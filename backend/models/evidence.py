from sqlalchemy import Column, Integer, String, Enum, DateTime, ForeignKey, func
from sqlalchemy.orm import relationship
from database import Base
import enum

class EvidenceType(str, enum.Enum):
    photograph = "photograph"
    sketch = "sketch"
    excavation_report = "excavation_report"
    research_paper = "research_paper"
    unesco_report = "unesco_report"
    architectural_comparison = "architectural_comparison"

class ReliabilityTier(str, enum.Enum):
    primary = "primary"
    secondary = "secondary"

class EvidenceSource(Base):
    __tablename__ = "evidence_sources"

    id = Column(Integer, primary_key=True, index=True)
    monument_id = Column(Integer, ForeignKey("monuments.id"), nullable=False)
    type = Column(Enum(EvidenceType), nullable=False)
    title = Column(String, nullable=False)
    source_citation_or_url = Column(String, nullable=False)
    date_or_era = Column(String, nullable=False)
    reliability_tier = Column(Enum(ReliabilityTier), nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)

    monument = relationship("Monument", back_populates="evidence_sources")
    element_links = relationship("EvidenceElementLink", back_populates="evidence")

class EvidenceElementLink(Base):
    __tablename__ = "evidence_element_links"

    id = Column(Integer, primary_key=True, index=True)
    evidence_id = Column(Integer, ForeignKey("evidence_sources.id"), nullable=False)
    element_id = Column(Integer, ForeignKey("reconstruction_elements.id"), nullable=False)

    evidence = relationship("EvidenceSource", back_populates="element_links")
    element = relationship("ReconstructionElement", back_populates="evidence_links")
