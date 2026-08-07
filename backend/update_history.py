from database import SessionLocal
from models.monument import Monument

HISTORICAL_CONTEXTS = {
    "konark-sun-temple": (
        "The Konark Sun Temple is a 13th-century CE Sun temple at Konark, Odisha, India. "
        "Attributed to King Narasimhadeva I of the Eastern Ganga Dynasty around 1250 CE, "
        "the complex is designed in the shape of a colossal 100-foot-high chariot with 24 "
        "elaborately carved stone wheels and seven galloping stone horses, pulling the sun god Surya across the heavens.\n\n"
        "Once rising over 200 feet high, the main Vimana sanctuary tower collapsed between the 15th and 17th "
        "centuries due to disputed causes ranging from structural instability of the sandy foundation to lightning strikes "
        "and naval invasions. Designated a UNESCO World Heritage Site in 1984, it remains one of India's most celebrated "
        "architectural wonders, often referenced in European maritime logs as the 'Black Pagoda'."
    ),
    "taj-mahal": (
        "The Taj Mahal is an ivory-white marble mausoleum situated on the right bank of the Yamuna River in Agra, "
        "Uttar Pradesh, India. Commissioned in 1631 by the fifth Mughal Emperor, Shah Jahan, to house the tomb of his "
        "beloved wife, Mumtaz Mahal, it also houses the tomb of Shah Jahan himself.\n\n"
        "The 42-acre complex encompasses a main tomb flanked by a red sandstone mosque and guest house, enclosed by "
        "a formal charbagh garden with a central reflecting pool. Constructed over a 22-year period by more than 20,000 "
        "artisans under the direction of a court board of architects led by Ustad Ahmad Lahori, the Taj Mahal is widely "
        "considered the jewel of Indo-Islamic architecture and a UNESCO World Heritage Site designated in 1983."
    ),
    "hampi-virupaksha": (
        "The Virupaksha Temple and Vitthala Temple complex at Hampi, located in the Vijayanagara district of Karnataka, "
        "India, formed the sacred core of the great Vijayanagara Empire (1336–1565 CE). Dedicated to Lord Virupaksha, a form "
        "of Shiva, the main shrine features a majestic 165-foot terraced Gopuram entrance tower overlooking the Tungabhadra River.\n\n"
        "The nearby Vitthala Temple contains the iconic 16th-century Stone Chariot (built by King Krishnadevaraya) and "
        "the famed Ranga Mantapa with 56 carved 'Musical Pillars' that resonate with acoustic notes when struck. Following "
        "the Battle of Talikota in 1565, the imperial city was sacked and left in dramatic boulder-strewn ruins, recognized "
        "as a UNESCO World Heritage Site in 1986."
    ),
    "khajuraho": (
        "The Khajuraho Group of Temples are 10th-to-11th century Hindu and Jain temples located in Chhatarpur district, "
        "Madhya Pradesh, India. Built by the Chandela Rajput dynasty between 885 CE and 1050 CE, the complex originally "
        "comprised 85 magnificent Nagara-style stone temples, of which 25 survive today across 20 square kilometers.\n\n"
        "Renowned worldwide for their intricate erotic sculptures, symbolic sacred geometry, and soaring curvilinear "
        "Shikhara towers resembling cosmic mountains (such as the Kandariya Mahadeva Temple), Khajuraho represents the "
        "pinnacle of medieval Indian temple architecture. Inscribed as a UNESCO World Heritage Site in 1986."
    ),
    "sanchi-stupa": (
        "The Great Stupa at Sanchi is one of India's oldest stone structures and a supreme monument of Buddhist art, "
        "located in Raisen district, Madhya Pradesh. Originally commissioned by Emperor Ashoka the Great of the Maurya "
        "Dynasty in the 3rd century BCE, the central hemispherical brick dome was later encased in stone during the Shunga period.\n\n"
        "The stupa is famous for its four elaborately carved stone Torana gateways (built in the 1st century BCE under the "
        "Satavahanas), depicting jataka tales, episodes from the Buddha's life, and decorative motifs. Rediscovered in 1818 "
        "by British officer General Taylor, the site underwent extensive restoration by Sir John Marshall and was named a UNESCO "
        "World Heritage Site in 1989."
    ),
    "mahabodhi": (
        "The Mahabodhi Temple Complex is an ancient, highly revered Buddhist temple in Bodh Gaya, Bihar, India, marking the "
        "exact location where Siddhartha Gautama (the Buddha) is said to have attained enlightenment beneath the sacred Bodhi Tree "
        "around 528 BCE.\n\n"
        "The first temple on the site was constructed by Emperor Ashoka in the 3rd century BCE, while the present 55-meter-high "
        "grand brick pyramid tower date back to the late Gupta Empire (5th–6th century CE). Survived through centuries of "
        "structural restoration and pilgrimage, it was designated a UNESCO World Heritage Site in 2002."
    )
}

def update_monument_history():
    db = SessionLocal()
    updated_count = 0
    for slug, text in HISTORICAL_CONTEXTS.items():
        monument = db.query(Monument).filter(Monument.slug == slug).first()
        if monument:
            monument.historical_description = text
            updated_count += 1
            print(f"Updated historical context for: {monument.name}")
    
    db.commit()
    db.close()
    print(f"Successfully updated historical context for {updated_count} monuments!")

if __name__ == "__main__":
    update_monument_history()
