from database import SessionLocal
from models.monument import Monument, AIReconstruction, ReconstructionElement, ReconstructionStatus, DamageLevel
from models.evidence import EvidenceSource, EvidenceElementLink, EvidenceType, ReliabilityTier
from models.timeline import TimelineEvent, EventType

def seed_taj_and_stubs():
    db = SessionLocal()

    # 1. Taj Mahal
    taj = db.query(Monument).filter(Monument.slug == 'taj-mahal').first()
    if taj:
        print("Seeding Taj Mahal AI Reconstruction...")
        rec = db.query(AIReconstruction).filter(AIReconstruction.monument_id == taj.id).first()
        if not rec:
            rec = AIReconstruction(
                monument_id=taj.id,
                version=1,
                status=ReconstructionStatus.approved,
                pipeline="mughal-v1",
                overall_confidence=94.5,
                approved_by=1
            )
            db.add(rec)
            db.commit()
            db.refresh(rec)
            
            elements = [
                ReconstructionElement(reconstruction_id=rec.id, element_name="Main Onion Dome (Gumbad)", evidence_density_score=0.98, source_reliability_score=0.96, ai_model_certainty_score=0.95, expert_validation_score=0.95, confidence_score=96.0),
                ReconstructionElement(reconstruction_id=rec.id, element_name="Four Corner Minarets", evidence_density_score=0.96, source_reliability_score=0.95, ai_model_certainty_score=0.94, expert_validation_score=0.95, confidence_score=95.0),
                ReconstructionElement(reconstruction_id=rec.id, element_name="Pietra Dura Marble Inlay", evidence_density_score=0.92, source_reliability_score=0.90, ai_model_certainty_score=0.93, expert_validation_score=0.93, confidence_score=92.0),
                ReconstructionElement(reconstruction_id=rec.id, element_name="Jali Lattice Screen & Cenotaphs", evidence_density_score=0.95, source_reliability_score=0.94, ai_model_certainty_score=0.94, expert_validation_score=0.93, confidence_score=94.0),
            ]
            db.add_all(elements)
            db.commit()
            for e in elements:
                db.refresh(e)

        print("Seeding Taj Mahal Evidence Sources...")
        if not db.query(EvidenceSource).filter(EvidenceSource.monument_id == taj.id).first():
            evidence_taj = [
                EvidenceSource(monument_id=taj.id, type=EvidenceType.excavation_report, title="Lord Curzon ASI Restoration Report (1904)", source_citation_or_url="ASI Archives", date_or_era="1904", reliability_tier=ReliabilityTier.primary),
                EvidenceSource(monument_id=taj.id, type=EvidenceType.unesco_report, title="UNESCO World Heritage Inscription Dossier (1983)", source_citation_or_url="UNESCO World Heritage Centre", date_or_era="1983", reliability_tier=ReliabilityTier.primary),
                EvidenceSource(monument_id=taj.id, type=EvidenceType.research_paper, title="Abdul Hamid Lahori Badshahnama Chronicle (1648)", source_citation_or_url="Royal Mughal Archives", date_or_era="1648", reliability_tier=ReliabilityTier.primary),
                EvidenceSource(monument_id=taj.id, type=EvidenceType.research_paper, title="Ebba Koch Architectural Survey of Taj Mahal Complex (2006)", source_citation_or_url="Prestel Publishing", date_or_era="2006", reliability_tier=ReliabilityTier.primary),
                EvidenceSource(monument_id=taj.id, type=EvidenceType.photograph, title="High-Resolution Laser Scanning Photogrammetric Survey (2020)", source_citation_or_url="ASI Digital Heritage Cell", date_or_era="2020", reliability_tier=ReliabilityTier.primary),
                EvidenceSource(monument_id=taj.id, type=EvidenceType.research_paper, title="Jean-Baptiste Tavernier Travel Chronicles (1665)", source_citation_or_url="Six Voyages of Tavernier", date_or_era="1665", reliability_tier=ReliabilityTier.secondary),
            ]
            db.add_all(evidence_taj)
            db.commit()

        print("Seeding Taj Mahal Timeline Events...")
        if not db.query(TimelineEvent).filter(TimelineEvent.monument_id == taj.id).first():
            events_taj = [
                TimelineEvent(monument_id=taj.id, event_type=EventType.construction, title="Commissioning by Shah Jahan (1631 CE)", description="Emperor Shah Jahan orders construction of the grand mausoleum in memory of his favorite wife Mumtaz Mahal.", year_or_era="1631 CE", sort_order=1),
                TimelineEvent(monument_id=taj.id, event_type=EventType.construction, title="Completion of Main Tomb (1643 CE)", description="Main white marble structure completed by over 20,000 stone carvers and artisans.", year_or_era="1643 CE", sort_order=2),
                TimelineEvent(monument_id=taj.id, event_type=EventType.construction, title="Completion of Entire Complex (1653 CE)", description="Surrounding gardens, guest houses, and outer courtyard completed.", year_or_era="1653 CE", sort_order=3),
                TimelineEvent(monument_id=taj.id, event_type=EventType.restoration, title="Lord Curzon Restoration (1908 CE)", description="British Viceroy Lord Curzon orders major structural restoration and redesign of gardens in English style.", year_or_era="1908 CE", sort_order=4),
                TimelineEvent(monument_id=taj.id, event_type=EventType.present, title="UNESCO World Heritage Listing (1983 CE)", description="Recognized as the jewel of Muslim art in India and one of the universally admired masterpieces of world heritage.", year_or_era="1983 CE", sort_order=5),
                TimelineEvent(monument_id=taj.id, event_type=EventType.restoration, title="Mud-Pack Conservation Treatment (2018 CE)", description="Fuller earth mud-pack applied to white marble to draw out yellowing pollutants and restore radiance.", year_or_era="2018 CE", sort_order=6)
            ]
            db.add_all(events_taj)
            db.commit()

    # 2. Hampi
    hampi = db.query(Monument).filter(Monument.slug == 'hampi-virupaksha').first()
    if hampi:
        print("Seeding Hampi AI Reconstruction & Evidence...")
        rec_h = db.query(AIReconstruction).filter(AIReconstruction.monument_id == hampi.id).first()
        if not rec_h:
            rec_h = AIReconstruction(monument_id=hampi.id, version=1, status=ReconstructionStatus.approved, pipeline="dravidian-v1", overall_confidence=87.0, approved_by=1)
            db.add(rec_h)
            db.commit()
            db.refresh(rec_h)
            
            elements_h = [
                ReconstructionElement(reconstruction_id=rec_h.id, element_name="Stone Chariot Sanctuary", evidence_density_score=0.92, source_reliability_score=0.90, ai_model_certainty_score=0.88, expert_validation_score=0.90, confidence_score=90.0),
                ReconstructionElement(reconstruction_id=rec_h.id, element_name="Ranga Mantapa Musical Pillars", evidence_density_score=0.85, source_reliability_score=0.88, ai_model_certainty_score=0.84, expert_validation_score=0.85, confidence_score=86.0),
            ]
            db.add_all(elements_h)
            db.commit()

        if not db.query(EvidenceSource).filter(EvidenceSource.monument_id == hampi.id).first():
            evidence_hampi = [
                EvidenceSource(monument_id=hampi.id, type=EvidenceType.excavation_report, title="ASI Hampi Archaeological Excavation Survey (1976)", source_citation_or_url="ASI Hampi Circle", date_or_era="1976", reliability_tier=ReliabilityTier.primary),
                EvidenceSource(monument_id=hampi.id, type=EvidenceType.unesco_report, title="UNESCO World Heritage Group of Monuments at Hampi (1986)", source_citation_or_url="UNESCO Archives", date_or_era="1986", reliability_tier=ReliabilityTier.primary),
                EvidenceSource(monument_id=hampi.id, type=EvidenceType.photograph, title="Alexander Greenlaw Original Photographs of Hampi (1856)", source_citation_or_url="British Library Archives", date_or_era="1856", reliability_tier=ReliabilityTier.primary)
            ]
            db.add_all(evidence_hampi)
            db.commit()

        if not db.query(TimelineEvent).filter(TimelineEvent.monument_id == hampi.id).first():
            events_hampi = [
                TimelineEvent(monument_id=hampi.id, event_type=EventType.construction, title="Establishment of Vijayanagara Empire (1336 CE)", description="Harihara I and Bukka Raya I found the empire; Virupaksha Temple expanded.", year_or_era="1336 CE", sort_order=1),
                TimelineEvent(monument_id=hampi.id, event_type=EventType.construction, title="Golden Age under Krishnadevaraya (1509-1529 CE)", description="Ranga Mantapa and eastern gopuram constructed.", year_or_era="1509-1529 CE", sort_order=2),
                TimelineEvent(monument_id=hampi.id, event_type=EventType.war, title="Battle of Talikota and Destruction (1565 CE)", description="Deccan Sultanates defeat Vijayanagara; Hampi is pillaged.", year_or_era="1565 CE", sort_order=3),
                TimelineEvent(monument_id=hampi.id, event_type=EventType.present, title="UNESCO Heritage Site Inscription (1986 CE)", description="Recognized for exceptional Dravidian architectural ruins.", year_or_era="1986 CE", sort_order=4)
            ]
            db.add_all(events_hampi)
            db.commit()

    db.close()
    print("All monuments seeded successfully!")

if __name__ == "__main__":
    seed_taj_and_stubs()
