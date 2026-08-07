from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
import models
from database import engine, Base, SessionLocal, get_db
from config import settings
from routers import auth, monuments, reconstructions, evidence, timeline, guide, admin
from seed import seed_database
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="HeritageVerse AI API")

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(monuments.router)
app.include_router(reconstructions.router)
app.include_router(evidence.router)
app.include_router(timeline.router)
app.include_router(guide.router)
app.include_router(admin.router)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "name": "HeritageVerse AI API",
        "version": "1.0.0",
        "docs_url": "/docs"
    }

@app.get("/api/confidence/{reconstruction_id}")
def get_confidence_alias(reconstruction_id: int, db=Depends(get_db)):
    return reconstructions.get_confidence(reconstruction_id=reconstruction_id, db=db)

@app.on_event("startup")
def on_startup():
    logger.info("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables created.")
    
    db = SessionLocal()
    try:
        logger.info("Seeding database...")
        seed_database(db)
        logger.info("Seeding complete.")
    finally:
        db.close()
