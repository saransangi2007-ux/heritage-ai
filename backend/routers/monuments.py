from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from typing import Optional, List
from database import get_db
from models.monument import Monument, AIReconstruction, ReconstructionElement
from models.evidence import EvidenceSource
from models.timeline import TimelineEvent
from schemas.monument import MonumentListResponse, MonumentResponse, MonumentCreate, MonumentUpdate
from middleware.auth import require_role
from models.user import Role

router = APIRouter(prefix="/api/monuments", tags=["monuments"])

@router.get("", response_model=MonumentListResponse)
def list_monuments(
    state: Optional[str] = None,
    dynasty: Optional[str] = None,
    century: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = 10,
    offset: int = 0,
    db: Session = Depends(get_db)
):
    query = db.query(Monument)
    if state:
        query = query.filter(Monument.state == state)
    if dynasty:
        query = query.filter(Monument.dynasty == dynasty)
    if search:
        query = query.filter(Monument.name.ilike(f"%{search}%"))
    
    total = query.count()
    monuments = query.offset(offset).limit(limit).all()
    
    resp_items = [MonumentResponse.model_validate(m) for m in monuments]
    return {"items": resp_items, "monuments": resp_items, "total": total}

@router.get("/{slug}", response_model=MonumentResponse)
def get_monument(slug: str, db: Session = Depends(get_db)):
    monument = db.query(Monument).filter(Monument.slug == slug).first()
    if not monument:
        raise HTTPException(status_code=404, detail="Monument not found")
        
    response = MonumentResponse.model_validate(monument)
    response.reconstruction_count = db.query(AIReconstruction).filter(AIReconstruction.monument_id == monument.id).count()
    response.evidence_count = db.query(EvidenceSource).filter(EvidenceSource.monument_id == monument.id).count()
    response.timeline_event_count = db.query(TimelineEvent).filter(TimelineEvent.monument_id == monument.id).count()
    
    latest_rec = db.query(AIReconstruction).filter(AIReconstruction.monument_id == monument.id).order_by(AIReconstruction.version.desc()).first()
    if latest_rec:
        from schemas.reconstruction import ReconstructionResponse
        response.reconstruction = ReconstructionResponse.model_validate(latest_rec)
    
    return response

@router.post("", response_model=MonumentResponse)
def create_monument(data: MonumentCreate, db: Session = Depends(get_db), current_user = Depends(require_role(Role.admin))):
    if db.query(Monument).filter(Monument.slug == data.slug).first():
        raise HTTPException(status_code=400, detail="Slug already exists")
    new_monument = Monument(**data.model_dump())
    db.add(new_monument)
    db.commit()
    db.refresh(new_monument)
    return MonumentResponse.model_validate(new_monument)

@router.put("/{id}", response_model=MonumentResponse)
def update_monument(id: int, data: MonumentUpdate, db: Session = Depends(get_db), current_user = Depends(require_role(Role.admin))):
    monument = db.query(Monument).filter(Monument.id == id).first()
    if not monument:
        raise HTTPException(status_code=404, detail="Monument not found")
    
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(monument, key, value)
        
    db.commit()
    db.refresh(monument)
    return MonumentResponse.model_validate(monument)

@router.delete("/{id}")
def delete_monument(id: int, db: Session = Depends(get_db), current_user = Depends(require_role(Role.admin))):
    monument = db.query(Monument).filter(Monument.id == id).first()
    if not monument:
        raise HTTPException(status_code=404, detail="Monument not found")
    db.delete(monument)
    db.commit()
    return {"status": "success"}
