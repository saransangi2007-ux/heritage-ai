from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from models.monument import ReconstructionStatus
from schemas.evidence import EvidenceSourceResponse

class GenerateRequest(BaseModel):
    monument_id: int

class ReconstructionElementBase(BaseModel):
    element_name: str
    confidence_score: float
    evidence_density_score: float
    source_reliability_score: float
    ai_model_certainty_score: float
    expert_validation_score: float
    notes: Optional[str] = None

class ReconstructionElementResponse(ReconstructionElementBase):
    id: int
    reconstruction_id: int

    class Config:
        from_attributes = True

class ReconstructionResponse(BaseModel):
    id: int
    monument_id: int
    version: int
    status: ReconstructionStatus
    pipeline: str
    overall_confidence: float
    generated_at: datetime
    approved_by: Optional[int] = None
    approved_at: Optional[datetime] = None
    elements: List[ReconstructionElementResponse] = []

    class Config:
        from_attributes = True

class ConfidenceElementResponse(ReconstructionElementResponse):
    linked_evidence: List[EvidenceSourceResponse] = []

class ConfidenceResponse(BaseModel):
    reconstruction_id: int
    overall_confidence: float
    elements: List[ConfidenceElementResponse]
