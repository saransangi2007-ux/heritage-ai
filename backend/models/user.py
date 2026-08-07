from sqlalchemy import Column, Integer, String, Enum, DateTime, func
from database import Base
import enum

class Role(str, enum.Enum):
    tourist = "tourist"
    researcher = "researcher"
    admin = "admin"

class AuthProvider(str, enum.Enum):
    local = "local"
    google = "google"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=True)
    role = Column(Enum(Role), default=Role.tourist, nullable=False)
    auth_provider = Column(Enum(AuthProvider), default=AuthProvider.local, nullable=False)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
