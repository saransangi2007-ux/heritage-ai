from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from models.monument import DamageLevel

class MonumentBase(BaseModel):
    name: str
    slug: str
    state: str
    district: str
    latitude: float
    longitude: float
    era: str
    dynasty: str
    architecture_style: str
    builder: str
    construction_year_start: Optional[int] = None
    construction_year_end: Optional[int] = None
    current_status: str
    unesco_status: str
    damage_level: DamageLevel
    historical_description: str
    hero_image_url: str

class MonumentCreate(MonumentBase):
    pass

class MonumentUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    state: Optional[str] = None
    district: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    era: Optional[str] = None
    dynasty: Optional[str] = None
    architecture_style: Optional[str] = None
    builder: Optional[str] = None
    construction_year_start: Optional[int] = None
    construction_year_end: Optional[int] = None
    current_status: Optional[str] = None
    unesco_status: Optional[str] = None
    damage_level: Optional[DamageLevel] = None
    historical_description: Optional[str] = None
    hero_image_url: Optional[str] = None

from schemas.reconstruction import ReconstructionResponse

class MonumentResponse(MonumentBase):
    id: int
    created_at: datetime
    updated_at: datetime
    
    # Extra fields for details response
    reconstruction_count: Optional[int] = None
    evidence_count: Optional[int] = None
    timeline_event_count: Optional[int] = None
    reconstruction: Optional[ReconstructionResponse] = None

    class Config:
        from_attributes = True

class MonumentListResponse(BaseModel):
    items: List[MonumentResponse]
    monuments: List[MonumentResponse]
    total: int
