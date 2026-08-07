from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List

from database import get_db
from models.user import User, Role
from models.monument import Monument, AIReconstruction, ReconstructionStatus
from models.evidence import EvidenceSource
from middleware.auth import require_role
from schemas.user import UserResponse

router = APIRouter(prefix="/api/admin", tags=["admin"])

class StatsResponse(BaseModel):
    total_monuments: int
    total_evidence: int
    total_users: int
    pending_reconstructions: int
    approved_reconstructions: int

@router.get("/stats", response_model=StatsResponse)
def get_stats(db: Session = Depends(get_db), current_user = Depends(require_role(Role.admin))):
    return StatsResponse(
        total_monuments=db.query(Monument).count(),
        total_evidence=db.query(EvidenceSource).count(),
        total_users=db.query(User).count(),
        pending_reconstructions=db.query(AIReconstruction).filter(AIReconstruction.status == ReconstructionStatus.pending_review).count(),
        approved_reconstructions=db.query(AIReconstruction).filter(AIReconstruction.status == ReconstructionStatus.approved).count()
    )

@router.get("/users", response_model=List[UserResponse])
def get_users(db: Session = Depends(get_db), current_user = Depends(require_role(Role.admin))):
    users = db.query(User).all()
    return [UserResponse.model_validate(u) for u in users]

class RoleUpdateRequest(BaseModel):
    role: Role

@router.put("/users/{user_id}/role", response_model=UserResponse)
def update_user_role(user_id: int, data: RoleUpdateRequest, db: Session = Depends(get_db), current_user = Depends(require_role(Role.admin))):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user.role = data.role
    db.commit()
    db.refresh(user)
    return UserResponse.model_validate(user)

@router.delete("/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db), current_user = Depends(require_role(Role.admin))):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    db.delete(user)
    db.commit()
    return {"status": "success"}
