'use client';

import React, { useState } from 'react';
import CompareSlider from '@/components/compare/CompareSlider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DISCLAIMER_TEXT } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const MONUMENT_DATA: Record<string, {
  name: string;
  beforeImg: string;
  afterImg: string;
  damage: string;
  preserved: string;
  notes: string;
  confidence: string;
  reconstructed: string;
  evidence: string;
}> = {
  konark: {
    name: "Sun Temple, Konark",
    beforeImg: "/images/konark-hero.jpg",
    afterImg: "/images/konark-reconstruction.jpg",
    damage: "Severe (Fallen Sanctuary Tower)",
    preserved: "Jagamohana (Audience Hall), 24 Carved Wheels, 7 Horses, Nata Mandir",
    notes: "Interior filled with sand in 1903 to prevent collapse. Ongoing chemical treatment for stone preservation.",
    confidence: "89.5% - High",
    reconstructed: "Main Shikhara Sanctuary (~70m height), Kalasa finial, Padma Dhwaja, Central Surya Idol",
    evidence: "ASI 1903 Conservation Reports, Alice Boner architectural sketches, Madala Panji temple records."
  },
  taj: {
    name: "Taj Mahal, Agra",
    beforeImg: "/images/taj-hero.jpg",
    afterImg: "/images/taj-hero.jpg",
    damage: "Minimal (Intact Structure)",
    preserved: "Main White Marble Mausoleum, 4 Minarets, Red Sandstone Mosque, Jali Lattice Screens",
    notes: "Fuller's earth mud-pack treatments applied to clean marble facade from atmospheric discolouration.",
    confidence: "96.0% - Very High",
    reconstructed: "Golden Finial Spire, Pietra Dura Inlays, Formal Charbagh Canal Reflecting Pool",
    evidence: "Abdul Hamid Lahori's Badshahnama (1648), Ebba Koch Architectural Survey, ASI 2020 Photogrammetry."
  },
  hampi: {
    name: "Vijaya Vittala, Hampi",
    beforeImg: "/images/hampi-hero.jpg",
    afterImg: "/images/hampi-hero.jpg",
    damage: "Moderate (Partially Ruined City)",
    preserved: "Stone Chariot, 56 Musical Pillars (Ranga Mantapa), Terraced Gopuram, Elephant Sculptures",
    notes: "Sacked in 1565 after Battle of Talikota. ASI ongoing structural stabilization of granite pillars.",
    confidence: "90.0% - High",
    reconstructed: "Stone Chariot Pinnacle Tower, Upper Gopuram Brick Finial, Sacred Courtyard Enclosure",
    evidence: "Alexander Greenlaw 1856 Photographs, ASI 1976 Excavation Survey, UNESCO Nomination Dossier."
  }
};

export default function ComparePage() {
  const [selectedKey, setSelectedKey] = useState<string>('konark');
  const data = MONUMENT_DATA[selectedKey] || MONUMENT_DATA['konark'];

  return (
    <div className="min-h-screen bg-navy text-warmWhite pb-20">
      <div className="container mx-auto px-6 pt-12 pb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif text-sand mb-4">Before & After Comparison</h1>
            <p className="text-stone-400 max-w-2xl">
              Drag the interactive slider to visually compare the current ruins with our AI-driven probabilistic reconstruction models.
            </p>
          </div>
          <div className="w-full md:w-72">
            <Select value={selectedKey} onValueChange={(val) => setSelectedKey(val || 'konark')}>
              <SelectTrigger className="w-full bg-stone-900 border-stone-800 text-sand h-12 rounded-xl">
                <SelectValue placeholder="Select Monument" />
              </SelectTrigger>
              <SelectContent className="bg-stone-900 border-stone-800 text-sand">
                <SelectItem value="konark">Sun Temple, Konark</SelectItem>
                <SelectItem value="taj">Taj Mahal, Agra</SelectItem>
                <SelectItem value="hampi">Vijaya Vittala, Hampi</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <CompareSlider 
          beforeLabel={`Current State: ${data.name}`}
          afterLabel={`AI 3D Reconstruction: ${data.name}`}
          beforeImage={data.beforeImg}
          afterImage={data.afterImg}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <Card className="bg-stone-900/50 border-stone-800 shadow-xl backdrop-blur-sm">
            <CardContent className="p-6">
              <h3 className="text-xl font-serif text-stone-300 mb-4 flex items-center gap-2">
                Current State Fact Sheet
              </h3>
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm text-stone-500 mb-1">Damage Level</dt>
                  <dd>
                    <Badge variant="outline" className="border-red-900/50 text-red-400 bg-red-900/10">
                      {data.damage}
                    </Badge>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-stone-500 mb-1">Preserved Architectural Elements</dt>
                  <dd className="text-stone-300">{data.preserved}</dd>
                </div>
                <div>
                  <dt className="text-sm text-stone-500 mb-1">Conservation Notes</dt>
                  <dd className="text-stone-300 text-sm">{data.notes}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card className="bg-stone-900/50 border-stone-800 shadow-xl backdrop-blur-sm">
            <CardContent className="p-6">
              <h3 className="text-xl font-serif text-sand mb-4 flex items-center gap-2">
                AI Reconstruction Insights
              </h3>
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm text-stone-500 mb-1">Overall AI Confidence Score</dt>
                  <dd>
                    <Badge variant="outline" className="border-terracotta text-terracotta bg-terracotta/10 font-bold">
                      {data.confidence}
                    </Badge>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-stone-500 mb-1">Key Reconstructed Elements</dt>
                  <dd className="text-stone-300">{data.reconstructed}</dd>
                </div>
                <div>
                  <dt className="text-sm text-stone-500 mb-1">Primary Backing Evidence</dt>
                  <dd className="text-stone-300 text-sm">{data.evidence}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 p-4 bg-stone-950 border border-stone-800 rounded-xl text-sm text-stone-400 text-center shadow-lg">
          <p className="font-semibold text-stone-300 mb-1">Evidence-Based Reconstruction Disclaimer</p>
          {DISCLAIMER_TEXT}
        </div>
      </div>
    </div>
  );
}
