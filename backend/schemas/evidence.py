from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from models.evidence import EvidenceType, ReliabilityTier

class EvidenceBase(BaseModel):
    type: EvidenceType
    title: str
    source_citation_or_url: str
    date_or_era: str
    reliability_tier: ReliabilityTier

class EvidenceCreateRequest(EvidenceBase):
    monument_id: int

class EvidenceSourceResponse(EvidenceBase):
    id: int
    monument_id: int
    created_at: datetime

    class Config:
        from_attributes = True
