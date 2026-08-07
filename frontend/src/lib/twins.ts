export type EvidenceLevel = "Verified" | "Inferred" | "Speculative";

export type ViewerMode = "present" | "reconstructed" | "compare";

export interface TwinHotspot {
  id: string;
  name: string;
  position: [number, number, number];
  function: string;
  condition: string;
  confidence: number;
  evidenceLevel: EvidenceLevel;
  classification: string;
  evidence: string;
}

export interface TourStop {
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface TwinConfig {
  model: "konark" | "nalanda" | "taj" | "hampi";
  name: string;
  shortName: string;
  tagline: string;
  disclaimer: string;
  defaultPosition: [number, number, number];
  defaultTarget: [number, number, number];
  introFrom: [number, number, number];
  minDistance: number;
  maxDistance: number;
  hotspots: TwinHotspot[];
  tour: TourStop[];
}

export const TWINS: Record<string, TwinConfig> = {
  konark: {
    model: "konark",
    name: "Sun Temple, Konark",
    shortName: "Konark",
    tagline:
      "Surya's grand stone chariot featuring 24 carved wheels, 7 galloping steeds, and the probable AI-reconstructed Rekha Deula shikhara tower.",
    disclaimer:
      "Prototype digital twin: procedural model based on ASI archaeological surveys, 19th-century engravings, and architectural parallels.",
    defaultPosition: [22, 14, 22],
    defaultTarget: [0, 4, 0],
    introFrom: [36, 26, 36],
    minDistance: 4,
    maxDistance: 50,
    hotspots: [
      {
        id: "hs-vimana",
        name: "Main Sanctum Tower (Vimana)",
        position: [0, 18, -8],
        function:
          "The soaring 70m curvilinear Rekha Deula tower housing the principal idol of Surya.",
        condition: "Collapsed by 17th century; lower platform stubs survive.",
        confidence: 68,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "1627 Ain-i-Akbari chronicles, 1868 survey drawings, and Kalinga rekha-deul structural proportions.",
      },
      {
        id: "hs-jagamohana",
        name: "Jagamohana (Audience Hall)",
        position: [0, 10, 5],
        function:
          "Assembly hall roofed with a 5-tier stepped pyramid pidha structure.",
        condition: "Intact stepped roof supported by interior sand-infill conservation.",
        confidence: 94,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence:
          "Direct 3D photogrammetry and ASI structural conservation records.",
      },
      {
        id: "hs-wheel",
        name: "Chariot Wheels",
        position: [-14.2, 3.2, 1.5],
        function:
          "Carved 3m stone wheels functioning as sundials with 8 major & 8 minor spokes.",
        condition: "All 24 wheels preserved in situ with high detail.",
        confidence: 98,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence:
          "Complete physical presence and high-resolution LiDAR scanning.",
      },
      {
        id: "hs-horses",
        name: "7 Galloping Horses",
        position: [0, 3, 22],
        function:
          "Stone steeds drawing Surya's celestial chariot toward the dawn horizon.",
        condition: "Partially restored fragments on the entrance ramp.",
        confidence: 86,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence:
          "Surviving torsos and 19th-century British survey photography.",
      },
      {
        id: "hs-natya",
        name: "Natya Mandapa (Dance Hall)",
        position: [0, 4, 27],
        function:
          "Pillared open pavilion for Odissi ritual dancers and musicians.",
        condition: "Platform and carved pillar shafts intact.",
        confidence: 91,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence:
          "Extensive carved relief friezes of dancers and musicians.",
      },
    ],
    tour: [
      { label: "Establishing View", position: [24, 16, 24], target: [0, 4, 0] },
      { label: "Chariot Wheels", position: [-16, 5, 4], target: [-14, 3, 1] },
      { label: "Jagamohana Pyramid Roof", position: [0, 16, 16], target: [0, 10, 5] },
      { label: "Reconstructed Rekha Deula Tower", position: [0, 24, -20], target: [0, 18, -8] },
      { label: "Natya Mandapa Dance Hall", position: [0, 6, 32], target: [0, 3, 27] },
    ],
  },

  nalanda: {
    model: "nalanda",
    name: "Nalanda Mahavihara",
    shortName: "Nalanda",
    tagline:
      "Ancient international university complex featuring the Great Stupa of Sariputra, monastery courtyards, and lecture halls.",
    disclaimer:
      "Prototype digital twin: volume reconstruction guided by ASI excavations and 7th-century Chinese pilgrim accounts.",
    defaultPosition: [22, 14, 22],
    defaultTarget: [0, 3, 0],
    introFrom: [38, 28, 38],
    minDistance: 5,
    maxDistance: 55,
    hotspots: [
      {
        id: "hs-sariputra",
        name: "Stupa of Sariputra (Temple 3)",
        position: [0, 8, -6],
        function:
          "Multi-tiered corner-turreted stupa sanctuary dedicated to the disciple Sariputra.",
        condition: "7 outer construction phases exposed by excavation; upper spire lost.",
        confidence: 82,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "Spooner & Page ASI excavation reports (1915–1937) and stucco sculpture panels.",
      },
      {
        id: "hs-monastery-w",
        name: "West Monastery Block (Vihara 1)",
        position: [-14, 3, 3],
        function:
          "Residential college block with double-row student cells surrounding a central shrine.",
        condition: "Lower brick walls, door sills, and stair treads preserved.",
        confidence: 88,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence:
          "In-situ brick masonry and bronze statue discoveries.",
      },
      {
        id: "hs-monastery-e",
        name: "East Monastery Block (Vihara 4)",
        position: [14, 3, 3],
        function:
          "Multi-storeyed monastic residence with pillared verandas and communal hearths.",
        condition: "Excavated layout intact up to 1st storey height.",
        confidence: 85,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence:
          "Charred grain deposits, drainage channels, and courtyard shrines.",
      },
      {
        id: "hs-lecture",
        name: "Pillared Assembly & Lecture Hall",
        position: [0, 2.5, 16],
        function:
          "Grand academic hall where Xuanzang and scholars debated Buddhist philosophy.",
        condition: "Brick podium and stone pillar sockets preserved.",
        confidence: 76,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence:
          "Xuanzang's Datang Xiyu Ji records and structural ground plan.",
      },
    ],
    tour: [
      { label: "Mahavihara Campus Overview", position: [26, 18, 26], target: [0, 3, 0] },
      { label: "Stupa of Sariputra", position: [4, 10, 8], target: [0, 8, -6] },
      { label: "Monk Cells & Courtyard", position: [-16, 6, 8], target: [-14, 3, 3] },
      { label: "Lecture Hall Platform", position: [0, 5, 22], target: [0, 2, 16] },
    ],
  },

  taj: {
    model: "taj",
    name: "Taj Mahal, Agra",
    shortName: "Taj Mahal",
    tagline:
      "Mughal ivory-white Makrana marble mausoleum featuring central onion gumbad dome, 4 minarets, and pietra-dura inlay.",
    disclaimer:
      "Prototype digital twin: high-fidelity 3D model incorporating royal court records and survey photogrammetry.",
    defaultPosition: [36, 22, 36],
    defaultTarget: [0, 10, -4],
    introFrom: [52, 36, 52],
    minDistance: 8,
    maxDistance: 100,
    hotspots: [
      {
        id: "hs-dome",
        name: "Central Onion Gumbad Dome",
        position: [0, 22, -4],
        function: "Double-shelled marble dome crowning the royal cenotaph chamber.",
        condition: "Fully intact with polished Makrana white marble cladding.",
        confidence: 99,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence: "Badshahnama 1632 court records & ASI laser scanning.",
      },
      {
        id: "hs-pishtaq",
        name: "Pishtaq Entrance Arch (Iwan)",
        position: [0, 9.4, 8],
        function: "Vaulted pointed archway inlaid with Quranic calligraphy in black marble.",
        condition: "Completely preserved original masonry.",
        confidence: 97,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence: "In-situ calligraphic inscriptions by Amanat Khan.",
      },
      {
        id: "hs-minaret",
        name: "Northwest Minaret",
        position: [-14, 14, -18],
        function: "41m three-tiered minaret built with slight outward tilt for seismic safety.",
        condition: "Intact with 3 balconies and crowning cupola.",
        confidence: 98,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence: "1940 ASI inclination studies & architectural surveys.",
      },
      {
        id: "hs-chattri",
        name: "Roof Corner Chattri",
        position: [7.5, 18, 3.5],
        function: "Domed pavilion providing light and ventilation to inner double-dome space.",
        condition: "Fully intact marble structure.",
        confidence: 96,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence: "Direct structural documentation.",
      },
      {
        id: "hs-finial",
        name: "Gilded Lotus Finial",
        position: [0, 30.5, -4],
        function: "Golden spire bearing traditional Islamic crescent and lotus emblem.",
        condition: "Replaced in gold-plated bronze during 19th-century conservation.",
        confidence: 95,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence: "1888 ASI restoration catalog.",
      },
    ],
    tour: [
      { label: "Charbagh Garden Perspective", position: [0, 12, 38], target: [0, 10, -4] },
      { label: "Grand Pishtaq Portal", position: [0, 8, 16], target: [0, 9, 8] },
      { label: "Central Onion Gumbad Dome", position: [14, 24, 14], target: [0, 22, -4] },
      { label: "Corner Minarets", position: [-20, 16, -10], target: [-14, 14, -18] },
    ],
  },

  hampi: {
    model: "hampi",
    name: "Vijaya Vittala, Hampi",
    shortName: "Hampi",
    tagline: "Vijayanagara Dravidian temple complex featuring the iconic Stone Chariot and 56 SaReGaMa musical pillars.",
    disclaimer:
      "Prototype digital twin: reconstructed Dravidian architectural elements based on Vijayanagara research.",
    defaultPosition: [28, 16, 28],
    defaultTarget: [0, 4, 0],
    introFrom: [44, 28, 44],
    minDistance: 5,
    maxDistance: 65,
    hotspots: [
      {
        id: "hs-chariot",
        name: "Stone Chariot Garuda Shrine",
        position: [0, 3, 10],
        function: "Monolithic granite shrine rendered as a temple chariot drawn by elephants.",
        condition: "Shrine and wheels intact; brick superstructure lost in late 19th c.",
        confidence: 93,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence: "1856 Alexander Greenlaw photographs showing lost brick dome intact.",
      },
      {
        id: "hs-gopuram",
        name: "9-Tier Gateway Gopuram",
        position: [0, 16, -18],
        function: "Monumental entrance tower with granite base and terraced stucco stories.",
        condition: "Granite gateway standing; upper stucco stories weathered.",
        confidence: 84,
        evidenceLevel: "Inferred",
        classification: "Inferred",
        evidence: "Hampi Ruins Survey by Colin Mackenzie (1799) & ASI records.",
      },
      {
        id: "hs-mantapa",
        name: "Ranga Mantapa (Musical Pillars)",
        position: [0, 4, -4],
        function: "Open 56-pillared hall engineered with acoustic granite shafts producing musical tones.",
        condition: "Intact ceiling slabs and carved musical pillars.",
        confidence: 96,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence: "Acoustic physics analysis by NPL & ASI conservation.",
      },
      {
        id: "hs-elephants",
        name: "Entrance Elephant Guard Sculptures",
        position: [-2.5, 2, 17],
        function: "Carved granite elephants guarding the chariot's processional ramp.",
        condition: "Extensive carved granite details preserved.",
        confidence: 92,
        evidenceLevel: "Verified",
        classification: "Verified",
        evidence: "Direct physical preservation on site.",
      },
    ],
    tour: [
      { label: "Temple Courtyard Overview", position: [24, 15, 24], target: [0, 4, 0] },
      { label: "Stone Chariot Shrine", position: [6, 4, 16], target: [0, 3, 10] },
      { label: "Musical Pillars Mantapa", position: [-10, 5, 2], target: [0, 4, -4] },
      { label: "Gateway Gopuram Tower", position: [0, 18, -8], target: [0, 16, -18] },
    ],
  },
};

export const getTwin = (id: string): TwinConfig | undefined => {
  if (TWINS[id]) return TWINS[id];
  if (id.includes("konark")) return TWINS.konark;
  if (id.includes("taj")) return TWINS.taj;
  if (id.includes("hampi")) return TWINS.hampi;
  if (id.includes("nalanda")) return TWINS.nalanda;
  return TWINS.konark;
};
