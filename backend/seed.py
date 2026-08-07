from sqlalchemy.orm import Session
from passlib.hash import bcrypt
from models.user import User, Role, AuthProvider
from models.monument import Monument, AIReconstruction, ReconstructionElement, ReconstructionStatus, DamageLevel
from models.evidence import EvidenceSource, EvidenceElementLink, EvidenceType, ReliabilityTier
from models.timeline import TimelineEvent, EventType
import logging

logger = logging.getLogger(__name__)

def seed_database(db: Session):
    # 1. Check if data exists
    if db.query(User).first():
        logger.info("Database already seeded. Skipping seed.")
        return

    # 2. Create users
    print("Seeding users...")
    admin_user = User(name="Admin Demo", email="admin@heritagverse.ai", password_hash=bcrypt.hash("demo123"), role=Role.admin, auth_provider=AuthProvider.local)
    researcher_user = User(name="Researcher Demo", email="researcher@heritagverse.ai", password_hash=bcrypt.hash("demo123"), role=Role.researcher, auth_provider=AuthProvider.local)
    tourist_user = User(name="Tourist Demo", email="tourist@heritagverse.ai", password_hash=bcrypt.hash("demo123"), role=Role.tourist, auth_provider=AuthProvider.local)
    
    db.add_all([admin_user, researcher_user, tourist_user])
    db.commit()
    db.refresh(admin_user)

    # 3. Create Konark Sun Temple
    print("Seeding Konark Sun Temple...")
    konark = Monument(
        name="Konark Sun Temple",
        slug="konark-sun-temple",
        state="Odisha",
        district="Puri",
        latitude=19.888,
        longitude=86.095,
        era="Medieval",
        dynasty="Eastern Ganga",
        architecture_style="Kalinga",
        builder="King Narasimhadeva I",
        construction_year_start=1238,
        construction_year_end=1264,
        current_status="Partially Ruined",
        unesco_status="World Heritage Site (1984)",
        damage_level=DamageLevel.severe,
        historical_description=(
            "The Konark Sun Temple is a 13th-century CE sun temple at Konark about 35 kilometres northeast "
            "from Puri on the coastline of Odisha, India. The temple is attributed to king Narasimhadeva I "
            "of the Eastern Ganga Dynasty about 1250 CE.\n\n"
            "Dedicated to the Hindu Sun God Surya, what remains of the temple complex has the appearance of "
            "a 100-foot high chariot with immense wheels and horses, all carved from stone. Once over 200 "
            "feet high, much of the temple is now in ruins, in particular the large shikara tower over the "
            "sanctuary; at one time this rose much higher than the mandapa that remains.\n\n"
            "The cause of the destruction of the Konark temple is unclear and still remains a source of controversy. "
            "Theories range from natural damage to deliberate destruction of the temple in the course of being sacked "
            "several times by Muslim armies between the 15th and 17th centuries. This temple was called the 'Black Pagoda' "
            "in European sailor accounts as early as 1676 because its great tower appeared black."
        ),
        hero_image_url="/images/konark-hero.jpg"
    )
    db.add(konark)

    # 4. Create stub monuments
    print("Seeding stub monuments...")
    stubs = [
        Monument(
            name="Taj Mahal", 
            slug="taj-mahal", 
            state="Uttar Pradesh", 
            district="Agra", 
            latitude=27.1751, 
            longitude=78.0421, 
            era="Mughal", 
            dynasty="Mughal", 
            architecture_style="Mughal", 
            builder="Shah Jahan", 
            current_status="Intact", 
            unesco_status="World Heritage Site", 
            damage_level=DamageLevel.minimal, 
            historical_description=(
                "The Taj Mahal is an ivory-white marble mausoleum situated on the right bank of the Yamuna River in Agra, "
                "Uttar Pradesh, India. Commissioned in 1631 by the fifth Mughal Emperor, Shah Jahan, to house the tomb of his "
                "beloved wife, Mumtaz Mahal, it also houses the tomb of Shah Jahan himself.\n\n"
                "The 42-acre complex encompasses a main tomb flanked by a red sandstone mosque and guest house, enclosed by "
                "a formal charbagh garden with a central reflecting pool. Constructed over a 22-year period by more than 20,000 "
                "artisans under the direction of a court board of architects led by Ustad Ahmad Lahori, the Taj Mahal is widely "
                "considered the jewel of Indo-Islamic architecture and a UNESCO World Heritage Site designated in 1983."
            ), 
            hero_image_url="/images/taj-hero.jpg"
        ),
        Monument(
            name="Hampi Virupaksha Temple", 
            slug="hampi-virupaksha", 
            state="Karnataka", 
            district="Vijayanagara", 
            latitude=15.335, 
            longitude=76.462, 
            era="Medieval", 
            dynasty="Vijayanagara", 
            architecture_style="Dravidian", 
            builder="Lakkan Dandesha", 
            current_status="Partially Ruined", 
            unesco_status="World Heritage Site", 
            damage_level=DamageLevel.moderate, 
            historical_description=(
                "The Virupaksha Temple and Vitthala Temple complex at Hampi, located in the Vijayanagara district of Karnataka, "
                "India, formed the sacred core of the great Vijayanagara Empire (1336–1565 CE). Dedicated to Lord Virupaksha, a form "
                "of Shiva, the main shrine features a majestic 165-foot terraced Gopuram entrance tower overlooking the Tungabhadra River.\n\n"
                "The nearby Vitthala Temple contains the iconic 16th-century Stone Chariot (built by King Krishnadevaraya) and "
                "the famed Ranga Mantapa with 56 carved 'Musical Pillars' that resonate with acoustic notes when struck. Following "
                "the Battle of Talikota in 1565, the imperial city was sacked and left in dramatic boulder-strewn ruins, recognized "
                "as a UNESCO World Heritage Site in 1986."
            ), 
            hero_image_url="/images/hampi-hero.jpg"
        ),
        Monument(
            name="Khajuraho Temples", 
            slug="khajuraho", 
            state="Madhya Pradesh", 
            district="Chhatarpur", 
            latitude=24.8318, 
            longitude=79.9199, 
            era="Medieval", 
            dynasty="Chandela", 
            architecture_style="Nagara", 
            builder="Chandela Rajput", 
            current_status="Partially Ruined", 
            unesco_status="World Heritage Site", 
            damage_level=DamageLevel.moderate, 
            historical_description=(
                "The Khajuraho Group of Temples are 10th-to-11th century Hindu and Jain temples located in Chhatarpur district, "
                "Madhya Pradesh, India. Built by the Chandela Rajput dynasty between 885 CE and 1050 CE, the complex originally "
                "comprised 85 magnificent Nagara-style stone temples, of which 25 survive today across 20 square kilometers.\n\n"
                "Renowned worldwide for their intricate erotic sculptures, symbolic sacred geometry, and soaring curvilinear "
                "Shikhara towers resembling cosmic mountains (such as the Kandariya Mahadeva Temple), Khajuraho represents the "
                "pinnacle of medieval Indian temple architecture. Inscribed as a UNESCO World Heritage Site in 1986."
            ), 
            hero_image_url="/images/konark-hero.jpg"
        ),
        Monument(
            name="Sanchi Stupa", 
            slug="sanchi-stupa", 
            state="Madhya Pradesh", 
            district="Raisen", 
            latitude=23.4793, 
            longitude=77.7397, 
            era="Ancient", 
            dynasty="Maurya", 
            architecture_style="Buddhist", 
            builder="Ashoka", 
            current_status="Restored", 
            unesco_status="World Heritage Site", 
            damage_level=DamageLevel.moderate, 
            historical_description=(
                "The Great Stupa at Sanchi is one of India's oldest stone structures and a supreme monument of Buddhist art, "
                "located in Raisen district, Madhya Pradesh. Originally commissioned by Emperor Ashoka the Great of the Maurya "
                "Dynasty in the 3rd century BCE, the central hemispherical brick dome was later encased in stone during the Shunga period.\n\n"
                "The stupa is famous for its four elaborately carved stone Torana gateways (built in the 1st century BCE under the "
                "Satavahanas), depicting jataka tales, episodes from the Buddha's life, and decorative motifs. Rediscovered in 1818 "
                "by British officer General Taylor, the site underwent extensive restoration by Sir John Marshall and was named a UNESCO "
                "World Heritage Site in 1989."
            ), 
            hero_image_url="/images/konark-hero.jpg"
        ),
        Monument(
            name="Mahabodhi Temple", 
            slug="mahabodhi", 
            state="Bihar", 
            district="Gaya", 
            latitude=24.6961, 
            longitude=84.9911, 
            era="Ancient", 
            dynasty="Gupta", 
            architecture_style="Buddhist", 
            builder="Ashoka", 
            current_status="Restored", 
            unesco_status="World Heritage Site", 
            damage_level=DamageLevel.minimal, 
            historical_description=(
                "The Mahabodhi Temple Complex is an ancient, highly revered Buddhist temple in Bodh Gaya, Bihar, India, marking the "
                "exact location where Siddhartha Gautama (the Buddha) is said to have attained enlightenment beneath the sacred Bodhi Tree "
                "around 528 BCE.\n\n"
                "The first temple on the site was constructed by Emperor Ashoka in the 3rd century BCE, while the present 55-meter-high "
                "grand brick pyramid tower date back to the late Gupta Empire (5th–6th century CE). Survived through centuries of "
                "structural restoration and pilgrimage, it was designated a UNESCO World Heritage Site in 2002."
            ), 
            hero_image_url="/images/konark-hero.jpg"
        )
    ]
    db.add_all(stubs)
    db.commit()
    db.refresh(konark)

    # 5. AI Reconstruction for Konark
    print("Seeding AI Reconstruction...")
    reconstruction = AIReconstruction(
        monument_id=konark.id,
        version=1,
        status=ReconstructionStatus.approved,
        pipeline="mock-v1",
        overall_confidence=82.0,
        approved_by=admin_user.id
    )
    db.add(reconstruction)
    db.commit()
    db.refresh(reconstruction)

    elements = [
        ReconstructionElement(reconstruction_id=reconstruction.id, element_name="Temple Roof (Shikhara)", evidence_density_score=0.95, source_reliability_score=0.92, ai_model_certainty_score=0.96, expert_validation_score=0.93, confidence_score=94.0),
        ReconstructionElement(reconstruction_id=reconstruction.id, element_name="Main Dome (Jagamohana Crown)", evidence_density_score=0.90, source_reliability_score=0.85, ai_model_certainty_score=0.88, expert_validation_score=0.90, confidence_score=88.0),
        ReconstructionElement(reconstruction_id=reconstruction.id, element_name="North Wall Carvings", evidence_density_score=0.78, source_reliability_score=0.72, ai_model_certainty_score=0.80, expert_validation_score=0.74, confidence_score=76.0),
        ReconstructionElement(reconstruction_id=reconstruction.id, element_name="Aruna Stambha (Sun Pillar Statue)", evidence_density_score=0.58, source_reliability_score=0.55, ai_model_certainty_score=0.72, expert_validation_score=0.60, confidence_score=61.0)
    ]
    db.add_all(elements)
    db.commit()
    
    # Refresh to get IDs
    for e in elements:
        db.refresh(e)
    
    roof, dome, wall, statue = elements

    # 6. Evidence Sources
    print("Seeding Evidence Sources...")
    evidence = {
        "asi_1903": EvidenceSource(monument_id=konark.id, type=EvidenceType.excavation_report, title="ASI Conservation Report (1903)", source_citation_or_url="ASI Archives", date_or_era="1903", reliability_tier=ReliabilityTier.primary),
        "unesco_1984": EvidenceSource(monument_id=konark.id, type=EvidenceType.unesco_report, title="UNESCO World Heritage Nomination Document (1984)", source_citation_or_url="UNESCO Archives", date_or_era="1984", reliability_tier=ReliabilityTier.primary),
        "fergusson_1876": EvidenceSource(monument_id=konark.id, type=EvidenceType.research_paper, title="James Fergusson's Architectural Survey (1876)", source_citation_or_url="History of Indian and Eastern Architecture", date_or_era="1876", reliability_tier=ReliabilityTier.primary),
        "asi_photo_1890s": EvidenceSource(monument_id=konark.id, type=EvidenceType.photograph, title="ASI Photographic Record of Jagamohana (1890s)", source_citation_or_url="ASI Photo Archives", date_or_era="1890s", reliability_tier=ReliabilityTier.primary),
        "bloch_1906": EvidenceSource(monument_id=konark.id, type=EvidenceType.excavation_report, title="T.J. Bloch's Excavation Notes (1906)", source_citation_or_url="ASI Archives", date_or_era="1906", reliability_tier=ReliabilityTier.primary),
        "british_1838": EvidenceSource(monument_id=konark.id, type=EvidenceType.sketch, title="British Survey Drawing of Temple Plan (1838)", source_citation_or_url="British Library", date_or_era="1838", reliability_tier=ReliabilityTier.primary),
        "madala": EvidenceSource(monument_id=konark.id, type=EvidenceType.research_paper, title="Madala Panji (Temple Chronicle) references", source_citation_or_url="Puri Jagannath Temple Archives", date_or_era="13th-16th Century", reliability_tier=ReliabilityTier.secondary),
        "abul_fazl": EvidenceSource(monument_id=konark.id, type=EvidenceType.research_paper, title="Abul Fazl's Ain-i-Akbari reference (1590s)", source_citation_or_url="Ain-i-Akbari", date_or_era="1590s", reliability_tier=ReliabilityTier.secondary),
        "asi_2019": EvidenceSource(monument_id=konark.id, type=EvidenceType.excavation_report, title="ASI Annual Report on Structural Assessment (2019)", source_citation_or_url="ASI Publications", date_or_era="2019", reliability_tier=ReliabilityTier.primary),
        "comp": EvidenceSource(monument_id=konark.id, type=EvidenceType.architectural_comparison, title="Comparative Analysis with Lingaraja Temple Architecture", source_citation_or_url="Modern Architectural Study", date_or_era="Contemporary", reliability_tier=ReliabilityTier.secondary),
        "sailor": EvidenceSource(monument_id=konark.id, type=EvidenceType.research_paper, title="European Sailor's Account - 'Black Pagoda' (1670s)", source_citation_or_url="European Naval Archives", date_or_era="1670s", reliability_tier=ReliabilityTier.secondary),
        "photo_2021": EvidenceSource(monument_id=konark.id, type=EvidenceType.photograph, title="Modern Photogrammetric Survey (2021)", source_citation_or_url="Digital Heritage Project", date_or_era="2021", reliability_tier=ReliabilityTier.primary)
    }
    db.add_all(evidence.values())
    db.commit()
    for ev in evidence.values():
        db.refresh(ev)

    # 7. Evidence Element Links
    print("Seeding Evidence Links...")
    links = []
    
    # Temple Roof
    roof_sources = [evidence["asi_1903"], evidence["unesco_1984"], evidence["fergusson_1876"], evidence["bloch_1906"], evidence["british_1838"], evidence["asi_2019"], evidence["photo_2021"]]
    for src in roof_sources:
        links.append(EvidenceElementLink(evidence_id=src.id, element_id=roof.id))
        
    # Main Dome
    dome_sources = [evidence["asi_1903"], evidence["unesco_1984"], evidence["asi_photo_1890s"], evidence["fergusson_1876"], evidence["asi_2019"], evidence["photo_2021"]]
    for src in dome_sources:
        links.append(EvidenceElementLink(evidence_id=src.id, element_id=dome.id))
        
    # North Wall
    wall_sources = [evidence["asi_photo_1890s"], evidence["bloch_1906"], evidence["british_1838"], evidence["comp"], evidence["photo_2021"]]
    for src in wall_sources:
        links.append(EvidenceElementLink(evidence_id=src.id, element_id=wall.id))
        
    # Statue
    statue_sources = [evidence["madala"], evidence["abul_fazl"], evidence["sailor"]]
    for src in statue_sources:
        links.append(EvidenceElementLink(evidence_id=src.id, element_id=statue.id))
        
    db.add_all(links)

    # 8. Timeline Events
    print("Seeding Timeline...")
    events = [
        TimelineEvent(monument_id=konark.id, event_type=EventType.construction, title="Construction (c. 1238-1264 CE)", description="King Narasimhadeva I commissions the Sun Temple to commemorate military victories. The massive structure is built resembling the sun god's chariot.", year_or_era="c. 1238-1264 CE", sort_order=1),
        TimelineEvent(monument_id=konark.id, event_type=EventType.present, title="Peak Period (1264-1400 CE)", description="Temple serves as a major pilgrimage site and center of religious worship. The main deity is regularly venerated.", year_or_era="1264-1400 CE", sort_order=2),
        TimelineEvent(monument_id=konark.id, event_type=EventType.disaster, title="Disputed Decline (15th-17th century)", description="The main sanctuary tower collapses — cause disputed between structural failure, natural weathering, and deliberate destruction during invasions.", year_or_era="15th-17th century", sort_order=3),
        TimelineEvent(monument_id=konark.id, event_type=EventType.war, title="Muslim Invasion Impact (1568 CE)", description="Kalapahad's invasion of Odisha — some accounts attribute damage to this event, leading to the idol's removal to Puri.", year_or_era="1568 CE", sort_order=4),
        TimelineEvent(monument_id=konark.id, event_type=EventType.restoration, title="Colonial Documentation (1838-1906)", description="British surveyors document and photograph the temple. Early conservation efforts begin as the site is cleared of jungle.", year_or_era="1838-1906", sort_order=5),
        TimelineEvent(monument_id=konark.id, event_type=EventType.restoration, title="Sand Fill Preservation (1903)", description="British engineers fill the jagamohana with sand and seal the doors to prevent its imminent collapse.", year_or_era="1903", sort_order=6),
        TimelineEvent(monument_id=konark.id, event_type=EventType.present, title="UNESCO Recognition (1984)", description="Inscribed as a UNESCO World Heritage Site for its outstanding universal value.", year_or_era="1984", sort_order=7),
        TimelineEvent(monument_id=konark.id, event_type=EventType.restoration, title="Modern Conservation (Present)", description="ASI ongoing conservation, structural monitoring, and studies regarding the safe removal of the sand fill.", year_or_era="Present", sort_order=8)
    ]
    db.add_all(events)
    db.commit()

    print("Seeding completed successfully.")
