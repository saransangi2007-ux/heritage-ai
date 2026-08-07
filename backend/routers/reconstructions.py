from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
import time
from datetime import datetime, timezone

from database import get_db
from models.monument import AIReconstruction, ReconstructionElement, Monument, ReconstructionStatus
from schemas.reconstruction import GenerateRequest, ReconstructionResponse, ConfidenceResponse, ConfidenceElementResponse
from schemas.evidence import EvidenceSourceResponse
from middleware.auth import require_role, get_current_user
from models.user import Role
from services.confidence import recompute_overall_confidence
from slowapi import Limiter
from slowapi.util import get_remote_address

router = APIRouter(prefix="/api/reconstructions", tags=["reconstructions"])
limiter = Limiter(key_func=get_remote_address)

@router.post("/generate", response_model=ReconstructionResponse, status_code=status.HTTP_202_ACCEPTED)
@limiter.limit("3/minute")
def generate_reconstruction(request: Request, data: GenerateRequest, db: Session = Depends(get_db)):
    monument = db.query(Monument).filter(Monument.id == data.monument_id).first()
    if not monument:
        raise HTTPException(status_code=404, detail="Monument not found")
    
    # Simulate generation delay
    time.sleep(2)
    
    reconstruction = db.query(AIReconstruction).filter(AIReconstruction.monument_id == data.monument_id).order_by(AIReconstruction.version.desc()).first()
    if not reconstruction:
        raise HTTPException(status_code=404, detail="No base reconstruction available for this monument")
        
    return ReconstructionResponse.model_validate(reconstruction)

@router.get("/{reconstruction_id}", response_model=ReconstructionResponse)
def get_reconstruction(reconstruction_id: int, db: Session = Depends(get_db)):
    rec = db.query(AIReconstruction).filter(AIReconstruction.id == reconstruction_id).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Reconstruction not found")
    return ReconstructionResponse.model_validate(rec)

@router.get("/{reconstruction_id}/confidence", response_model=ConfidenceResponse)
def get_confidence(reconstruction_id: int, db: Session = Depends(get_db)):
    rec = db.query(AIReconstruction).filter(AIReconstruction.id == reconstruction_id).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Reconstruction not found")
        
    elements = []
    for el in rec.elements:
        linked = [link.evidence for link in el.evidence_links]
        el_resp = ConfidenceElementResponse.model_validate(el)
        el_resp.linked_evidence = [EvidenceSourceResponse.model_validate(ev) for ev in linked]
        elements.append(el_resp)
        
    return ConfidenceResponse(
        reconstruction_id=rec.id,
        overall_confidence=rec.overall_confidence,
        elements=elements
    )

@router.put("/{reconstruction_id}/approve", response_model=ReconstructionResponse)
def approve_reconstruction(reconstruction_id: int, db: Session = Depends(get_db), current_user = Depends(require_role(Role.admin))):
    rec = db.query(AIReconstruction).filter(AIReconstruction.id == reconstruction_id).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Reconstruction not found")
        
    rec.status = ReconstructionStatus.approved
    rec.approved_by = current_user.id
    rec.approved_at = datetime.now(timezone.utc)
    
    for el in rec.elements:
        el.expert_validation_score = 1.0
        
    db.commit()
    recompute_overall_confidence(db, rec.id)
    db.refresh(rec)
    return ReconstructionResponse.model_validate(rec)

@router.put("/{reconstruction_id}/elements/{element_id}/approve")
def approve_element(reconstruction_id: int, element_id: int, db: Session = Depends(get_db), current_user = Depends(require_role(Role.admin))):
    el = db.query(ReconstructionElement).filter(ReconstructionElement.id == element_id, ReconstructionElement.reconstruction_id == reconstruction_id).first()
    if not el:
        raise HTTPException(status_code=404, detail="Element not found")
        
    el.expert_validation_score = 1.0
    db.commit()
    new_overall = recompute_overall_confidence(db, reconstruction_id)
    return {"status": "success", "new_overall_confidence": new_overall}
