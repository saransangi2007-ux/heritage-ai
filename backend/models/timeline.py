from sqlalchemy import Column, Integer, String, Text, Enum, DateTime, ForeignKey, func
from sqlalchemy.orm import relationship
from database import Base
import enum

class EventType(str, enum.Enum):
    construction = "construction"
    expansion = "expansion"
    war = "war"
    disaster = "disaster"
    restoration = "restoration"
    present = "present"

class TimelineEvent(Base):
    __tablename__ = "timeline_events"

    id = Column(Integer, primary_key=True, index=True)
    monument_id = Column(Integer, ForeignKey("monuments.id"), nullable=False)
    event_type = Column(Enum(EventType), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    year_or_era = Column(String, nullable=False)
    sort_order = Column(Integer, nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)

    monument = relationship("Monument", back_populates="timeline_events")
