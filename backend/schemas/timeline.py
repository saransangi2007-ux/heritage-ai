from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from models.timeline import EventType

class TimelineEventBase(BaseModel):
    event_type: EventType
    title: str
    description: str
    year_or_era: str
    sort_order: int

class TimelineEventCreate(TimelineEventBase):
    monument_id: int

class TimelineEventResponse(TimelineEventBase):
    id: int
    monument_id: int
    created_at: datetime

    class Config:
        from_attributes = True
