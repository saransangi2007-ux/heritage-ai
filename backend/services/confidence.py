from sqlalchemy.orm import Session
from models.monument import AIReconstruction, ReconstructionElement

def compute_element_confidence(evidence_density: float, source_reliability: float, ai_model_certainty: float, expert_validation: float) -> float:
    # confidence_score = 0.35 * evidence_density + 0.25 * source_reliability + 0.20 * ai_model_certainty + 0.20 * expert_validation
    return round(
        0.35 * evidence_density + 
        0.25 * source_reliability + 
        0.20 * ai_model_certainty + 
        0.20 * expert_validation, 
    2) * 100

def recompute_overall_confidence(db: Session, reconstruction_id: int):
    reconstruction = db.query(AIReconstruction).filter(AIReconstruction.id == reconstruction_id).first()
    if not reconstruction:
        return None
    
    elements = reconstruction.elements
    if not elements:
        reconstruction.overall_confidence = 0.0
        db.commit()
        return 0.0
        
    total_confidence = 0.0
    for el in elements:
        el.confidence_score = (
            0.35 * el.evidence_density_score + 
            0.25 * el.source_reliability_score + 
            0.20 * el.ai_model_certainty_score + 
            0.20 * el.expert_validation_score
        ) * 100
        total_confidence += el.confidence_score
        
    overall = round(total_confidence / len(elements), 2)
    reconstruction.overall_confidence = overall
    db.commit()
    return overall
