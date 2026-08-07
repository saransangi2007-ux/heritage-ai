from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional, List

from database import get_db
from models.evidence import EvidenceSource, EvidenceElementLink
from schemas.evidence import EvidenceSourceResponse, EvidenceCreateRequest
from middleware.auth import require_role
from models.user import Role

router = APIRouter(prefix="/api/evidence", tags=["evidence"])

@router.get("/monument/{monument_id}", response_model=List[EvidenceSourceResponse])
def get_monument_evidence(monument_id: int, type: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(EvidenceSource).filter(EvidenceSource.monument_id == monument_id)
    if type:
        query = query.filter(EvidenceSource.type == type)
    return [EvidenceSourceResponse.model_validate(e) for e in query.all()]

@router.get("/{evidence_id}", response_model=EvidenceSourceResponse)
def get_evidence(evidence_id: int, db: Session = Depends(get_db)):
    ev = db.query(EvidenceSource).filter(EvidenceSource.id == evidence_id).first()
    if not ev:
        raise HTTPException(status_code=404, detail="Evidence not found")
    return EvidenceSourceResponse.model_validate(ev)

@router.post("", response_model=EvidenceSourceResponse)
def create_evidence(
    data: EvidenceCreateRequest, 
    db: Session = Depends(get_db), 
    current_user = Depends(require_role(Role.admin))
):
    if current_user.role not in [Role.admin, Role.researcher]:
        raise HTTPException(status_code=403, detail="Not enough permissions")
        
    ev = EvidenceSource(**data.model_dump())
    db.add(ev)
    db.commit()
    db.refresh(ev)
    return EvidenceSourceResponse.model_validate(ev)

@router.get("/element/{element_id}", response_model=List[EvidenceSourceResponse])
def get_element_evidence(element_id: int, db: Session = Depends(get_db)):
    links = db.query(EvidenceElementLink).filter(EvidenceElementLink.element_id == element_id).all()
    evidence_sources = [link.evidence for link in links]
    return [EvidenceSourceResponse.model_validate(e) for e in evidence_sources]
