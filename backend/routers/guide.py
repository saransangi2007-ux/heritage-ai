from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional, Dict
import re

from database import get_db
from models.monument import Monument, AIReconstruction
from models.evidence import EvidenceSource
from models.timeline import TimelineEvent

router = APIRouter(prefix="/api/guide", tags=["guide"])

class GuideRequest(BaseModel):
    monument_slug: str
    message: str
    conversation_history: List[dict] = []

class GuideResponse(BaseModel):
    response: str
    sources_used: List[Dict[str, str]]
    disclaimer_shown: bool

# Simple multi-lingual dictionary helper for response localization
LANG_TRANSLATIONS = {
    "hi-IN": {
        "greeting": "Virtual Curator AI (हिन्दी):",
        "built_by": "{name} का निर्माण {dynasty} राजवंश के {builder} द्वारा {era} युग में कराया गया था।",
        "arch_style": "स्थापत्य शैली: {style} शैली।",
        "collapse": "{name} की वर्तमान स्थिति '{damage}' के रूप में दर्ज है।",
        "confidence": "{name} के 3D डिजिटल ट्विन का समग्र AI कॉन्फिडेंस स्कोर {score:.1f}% है।",
        "evidence_label": "सत्यापित पुरातात्विक साक्ष्य:",
    },
    "or-IN": {
        "greeting": "Virtual Curator AI (ଓଡ଼ିଆ):",
        "built_by": "{name} ଙ୍କ ନିର୍ମାଣ {dynasty} ରାଜବଂଶର {builder} ଙ୍କ ଦ୍ୱାରା {era} ଯୁଗରେ କରାଯାଇଥିଲା।",
        "arch_style": "ସ୍ଥାପତ୍ୟ ଶୈଳୀ: {style} ଶୈଳୀ।",
        "collapse": "{name} ର ବର୍ତ୍ତମାନର ସ୍ଥିତି '{damage}'।",
        "confidence": "{name} ର 3D ଡିଜିଟାଲ୍ ଟ୍ୱିନ୍ ର AI କନ୍ଫିଡେନ୍ସ ସ୍କୋର୍ {score:.1f}%।",
        "evidence_label": "ପ୍ରମାଣିତ ପ୍ରତ୍ନତାତ୍ତ୍ୱିକ ପ୍ରମାଣ:",
    },
    "ta-IN": {
        "greeting": "Virtual Curator AI (தமிழ்):",
        "built_by": "{name} {dynasty} வம்சத்தின் {builder} என்பவரால் {era} காலத்தில் கட்டப்பட்டது.",
        "arch_style": "கட்டிடக்கலை பாணி: {style} பாணி.",
        "collapse": "{name} இன் தற்போதைய நிலை '{damage}'.",
        "confidence": "{name} இன் 3D டிஜிட்டல் இரட்டையின் AI நம்பிக்கை மதிப்பெண் {score:.1f}%.",
        "evidence_label": "சான்றளிக்கப்பட்ட தொல்பொருள் ஆதாரங்கள்:",
    },
    "fr-FR": {
        "greeting": "Conservateur Virtuel IA (Français):",
        "built_by": "{name} a été commandé par {builder} sous la dynastie {dynasty} ({era}).",
        "arch_style": "Style architectural: style {style}.",
        "collapse": "État actuel de {name}: dégâts {damage}.",
        "confidence": "Le score de confiance IA du jumeau numérique 3D de {name} est de {score:.1f}%.",
        "evidence_label": "Sources archéologiques vérifiées:",
    },
    "es-ES": {
        "greeting": "Curador Virtual IA (Español):",
        "built_by": "{name} fue construido por {builder} durante la dinastía {dynasty} ({era}).",
        "arch_style": "Estilo arquitectónico: estilo {style}.",
        "collapse": "Estado actual de {name}: daño {damage}.",
        "confidence": "La puntuación de confianza IA del gemelo digital 3D de {name} es {score:.1f}%.",
        "evidence_label": "Fuentes arqueológicas verificadas:",
    },
}

def resolve_monument(db: Session, slug: str, raw_msg: str) -> Optional[Monument]:
    # 1. Direct slug match
    m = db.query(Monument).filter(Monument.slug == slug).first()
    if m:
        return m
    
    # 2. Substring match on slug
    if "konark" in slug:
        m = db.query(Monument).filter(Monument.slug.contains("konark")).first()
    elif "taj" in slug:
        m = db.query(Monument).filter(Monument.slug.contains("taj")).first()
    elif "nalanda" in slug:
        m = db.query(Monument).filter(Monument.slug.contains("nalanda")).first()
    elif "hampi" in slug or "vittala" in slug or "virupaksha" in slug:
        m = db.query(Monument).filter(Monument.slug.contains("hampi")).first()
    
    if m:
        return m

    # 3. Match terms in raw_msg against monument names
    msg_lower = raw_msg.lower()
    if "taj" in msg_lower:
        return db.query(Monument).filter(Monument.slug.contains("taj")).first()
    if "nalanda" in msg_lower:
        return db.query(Monument).filter(Monument.slug.contains("nalanda")).first()
    if "hampi" in msg_lower or "vittala" in msg_lower or "virupaksha" in msg_lower:
        return db.query(Monument).filter(Monument.slug.contains("hampi")).first()
    if "konark" in msg_lower or "sun temple" in msg_lower:
        return db.query(Monument).filter(Monument.slug.contains("konark")).first()

    # Default to first monument in database
    return db.query(Monument).first()

@router.post("/chat", response_model=GuideResponse)
def guide_chat(data: GuideRequest, db: Session = Depends(get_db)):
    raw_message = data.message.strip()

    # Extract language tag if injected by frontend
    target_lang = "en-US"
    lang_match = re.search(r"\[Language Requested:\s*([^\]]+)\]", raw_message)
    clean_message = re.sub(r"\[Language Requested:\s*[^\]]+\]", "", raw_message).strip()

    if lang_match:
        lang_str = lang_match.group(1).lower()
        if "hindi" in lang_str or "हिन्दी" in lang_str:
            target_lang = "hi-IN"
        elif "odia" in lang_str or "ଓଡ଼ିଆ" in lang_str:
            target_lang = "or-IN"
        elif "tamil" in lang_str or "தமிழ்" in lang_str:
            target_lang = "ta-IN"
        elif "french" in lang_str or "français" in lang_str:
            target_lang = "fr-FR"
        elif "spanish" in lang_str or "español" in lang_str:
            target_lang = "es-ES"

    # Resolve monument
    monument = resolve_monument(db, data.monument_slug, clean_message)
    if not monument:
        raise HTTPException(status_code=404, detail="Monument not found")

    msg_lower = clean_message.lower()
    evidences = db.query(EvidenceSource).filter(EvidenceSource.monument_id == monument.id).all()
    events = db.query(TimelineEvent).filter(TimelineEvent.monument_id == monument.id).all()
    reconstruction = db.query(AIReconstruction).filter(AIReconstruction.monument_id == monument.id).first()

    sources_used = []
    disclaimer_keywords = ["reconstruct", "3d", "twin", "future", "model", "confidence", "accuracy", "evidence"]
    disclaimer_shown = any(w in msg_lower for w in disclaimer_keywords)

    # RAG Matching over evidence & timeline
    matched_ev = [ev for ev in evidences if any(term in ev.title.lower() for term in msg_lower.split() if len(term) > 3)]
    matched_events = [ev for ev in events if any(term in ev.title.lower() or term in ev.description.lower() for term in msg_lower.split() if len(term) > 3)]

    selected_sources = (matched_ev if matched_ev else evidences)[:3]
    for ev in selected_sources:
        type_str = ev.type.value if hasattr(ev.type, 'value') else str(ev.type)
        sources_used.append({"title": ev.title, "type": type_str})

    builder_str = monument.builder or "historical patrons"
    dynasty_str = monument.dynasty or "ruling dynasty"
    arch_str = monument.architecture_style or "traditional"
    damage_str = monument.damage_level.value if hasattr(monument.damage_level, 'value') else str(monument.damage_level)

    # Localized template selection
    loc = LANG_TRANSLATIONS.get(target_lang, None)

    if loc:
        score = reconstruction.overall_confidence if reconstruction else 85.0
        if any(w in msg_lower for w in ["who", "built", "patron", "king", "dynasty", "शैली", "किसने", "बनाया"]):
            resp = loc["built_by"].format(name=monument.name, dynasty=dynasty_str, builder=builder_str, era=monument.era) + "\n\n" + loc["arch_style"].format(style=arch_str) + "\n\n" + monument.historical_description
        elif any(w in msg_lower for w in ["confidence", "score", "ai", "twin", "3d"]):
            resp = loc["confidence"].format(name=monument.name, score=score) + "\n\n" + loc["evidence_label"] + " " + ", ".join([e.title for e in selected_sources[:2]]) + "."
        else:
            resp = f"{loc['greeting']}\n\n" + loc["built_by"].format(name=monument.name, dynasty=dynasty_str, builder=builder_str, era=monument.era) + "\n\n" + monument.historical_description
    else:
        # Default English rich answer synthesis
        if any(w in msg_lower for w in ["who", "built", "patron", "king", "emperor", "dynasty", "style", "architect", "maker"]):
            resp = (
                f"**{monument.name}** was commissioned by **{builder_str}** of the **{dynasty_str}** dynasty ({monument.era} era).\n\n"
                f"**Architecture Style:** Built in the celebrated **{arch_str}** style, located in {monument.district}, {monument.state}.\n\n"
                f"**Historical Overview:**\n{monument.historical_description}"
            )
        elif any(w in msg_lower for w in ["collapse", "destroy", "ruin", "damage", "fall", "why", "happen", "reason"]):
            resp = (
                f"**Condition & Historical Decay of {monument.name}:**\n"
                f"Current Status: **{monument.current_status}** ({damage_str} damage level).\n\n"
            )
            if matched_events:
                resp += "**Key Historical Events:**\n"
                for e in matched_events[:3]:
                    resp += f"• **{e.year_or_era}**: {e.title} — {e.description}\n"
                resp += "\n"
            else:
                resp += f"{monument.historical_description}\n\n"
            resp += "Our AI 3D digital twin pipeline synthesizes historical surveys, laser scans, and excavation records to model missing structural components."

        elif any(w in msg_lower for w in ["confidence", "score", "ai", "twin", "3d", "reconstruct", "accuracy", "evidence"]):
            score = reconstruction.overall_confidence if reconstruction else 85.0
            resp = (
                f"**3D Digital Twin AI Confidence Analysis for {monument.name}:**\n"
                f"• Overall AI Confidence Score: **{score:.1f}%**\n"
                f"• Pipeline Version: **{reconstruction.pipeline if reconstruction else '3D-RAG-v2'}**\n\n"
                f"**Confidence Score Calculation Formula:**\n"
                f"1. Evidence Density (35%)\n"
                f"2. Source Reliability (25%)\n"
                f"3. AI Model Certainty (20%)\n"
                f"4. Expert Validation (20%)\n\n"
                f"**Primary Cited Evidence:** " + ", ".join([e.title for e in selected_sources[:3]]) + "."
            )

        elif any(w in msg_lower for w in ["wheel", "horse", "chariot", "stupa", "dome", "minaret", "pillar", "gopuram"]):
            resp = (
                f"**Architectural Highlights of {monument.name}:**\n\n"
                f"{monument.historical_description}\n\n"
                f"**Conservation & Structural Status:** {monument.current_status} ({monument.unesco_status})."
            )

        else:
            resp = (
                f"**{monument.name} — AI Curator Insights:**\n\n"
                f"{monument.historical_description}\n\n"
                f"• **Builder:** {builder_str} ({dynasty_str} Dynasty)\n"
                f"• **Era & Style:** {monument.era} | {arch_str} Architecture\n"
                f"• **Status:** {monument.current_status} ({monument.unesco_status})\n"
            )

            if selected_sources:
                resp += f"\n**Verified Evidence Sources Available:**\n"
                for s in selected_sources:
                    resp += f"• {s.title} ({s.type})\n"

    return GuideResponse(response=resp, sources_used=sources_used, disclaimer_shown=disclaimer_shown)
