from sqlalchemy import Column, Integer, String, Float, Text, Enum, DateTime, ForeignKey, func
from sqlalchemy.orm import relationship
from database import Base
import enum

class DamageLevel(str, enum.Enum):
    minimal = "minimal"
    moderate = "moderate"
    severe = "severe"
    critical = "critical"
    destroyed = "destroyed"

class Monument(Base):
    __tablename__ = "monuments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    slug = Column(String, unique=True, index=True, nullable=False)
    state = Column(String, nullable=False)
    district = Column(String, nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    era = Column(String, nullable=False)
    dynasty = Column(String, nullable=False)
    architecture_style = Column(String, nullable=False)
    builder = Column(String, nullable=False)
    construction_year_start = Column(Integer, nullable=True)
    construction_year_end = Column(Integer, nullable=True)
    current_status = Column(String, nullable=False)
    unesco_status = Column(String, nullable=False)
    damage_level = Column(Enum(DamageLevel), nullable=False)
    historical_description = Column(Text, nullable=False)
    hero_image_url = Column(String, nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now(), nullable=False)

    reconstructions = relationship("AIReconstruction", back_populates="monument")
    evidence_sources = relationship("EvidenceSource", back_populates="monument")
    timeline_events = relationship("TimelineEvent", back_populates="monument")

class ReconstructionStatus(str, enum.Enum):
    draft = "draft"
    pending_review = "pending_review"
    approved = "approved"

class AIReconstruction(Base):
    __tablename__ = "ai_reconstructions"

    id = Column(Integer, primary_key=True, index=True)
    monument_id = Column(Integer, ForeignKey("monuments.id"), nullable=False)
    version = Column(Integer, nullable=False)
    status = Column(Enum(ReconstructionStatus), default=ReconstructionStatus.draft, nullable=False)
    pipeline = Column(String, nullable=False)
    overall_confidence = Column(Float, nullable=False)
    generated_at = Column(DateTime, server_default=func.now(), nullable=False)
    approved_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    approved_at = Column(DateTime, nullable=True)

    monument = relationship("Monument", back_populates="reconstructions")
    elements = relationship("ReconstructionElement", back_populates="reconstruction")
    approver = relationship("User")

class ReconstructionElement(Base):
    __tablename__ = "reconstruction_elements"

    id = Column(Integer, primary_key=True, index=True)
    reconstruction_id = Column(Integer, ForeignKey("ai_reconstructions.id"), nullable=False)
    element_name = Column(String, nullable=False)
    confidence_score = Column(Float, nullable=False)
    evidence_density_score = Column(Float, nullable=False)
    source_reliability_score = Column(Float, nullable=False)
    ai_model_certainty_score = Column(Float, nullable=False)
    expert_validation_score = Column(Float, nullable=False)
    notes = Column(Text, nullable=True)

    reconstruction = relationship("AIReconstruction", back_populates="elements")
    evidence_links = relationship("EvidenceElementLink", back_populates="element")
