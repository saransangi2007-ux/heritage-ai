from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models.timeline import TimelineEvent
from schemas.timeline import TimelineEventResponse, TimelineEventCreate
from middleware.auth import require_role
from models.user import Role

router = APIRouter(prefix="/api/timeline", tags=["timeline"])

@router.get("/monument/{monument_id}", response_model=List[TimelineEventResponse])
def get_monument_timeline(monument_id: int, db: Session = Depends(get_db)):
    events = db.query(TimelineEvent).filter(TimelineEvent.monument_id == monument_id).order_by(TimelineEvent.sort_order.asc()).all()
    return [TimelineEventResponse.model_validate(e) for e in events]

@router.post("", response_model=TimelineEventResponse)
def create_timeline_event(
    data: TimelineEventCreate, 
    db: Session = Depends(get_db), 
    current_user = Depends(require_role(Role.admin))
):
    event = TimelineEvent(**data.model_dump())
    db.add(event)
    db.commit()
    db.refresh(event)
    return TimelineEventResponse.model_validate(event)
