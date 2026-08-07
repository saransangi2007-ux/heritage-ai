'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchMonumentBySlug } from '@/lib/api';
import type { Monument } from '@/types';
import dynamic from 'next/dynamic';
import Timeline from '@/components/timeline/Timeline';
import EvidenceExplorer from '@/components/evidence/EvidenceExplorer';
import ConfidencePanel from '@/components/confidence/ConfidencePanel';
import HeritageGuide from '@/components/guide/HeritageGuide';
import { Sparkles, Box, Clock, ShieldCheck, Cpu, Bot } from 'lucide-react';

const DigitalTwinViewer = dynamic(() => import('@/components/viewer/DigitalTwinViewer'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-[650px] bg-stone-950 rounded-2xl flex items-center justify-center border border-stone-800">
      <div className="flex flex-col items-center gap-4 text-stone-400">
        <div className="w-10 h-10 border-4 border-stone-700 border-t-cyan-400 rounded-full animate-spin"></div>
        <p className="font-serif text-lg text-sand">Initializing 3D Spatial Scene...</p>
      </div>
    </div>
  )
});

export default function MonumentDetailPage() {
  const { slug } = useParams();
  const [monument, setMonument] = useState<Monument | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMonument = async () => {
      try {
        setLoading(true);
        if (typeof slug === 'string') {
          const data = await fetchMonumentBySlug(slug);
          setMonument(data);
        }
      } catch (error) {
        console.error("Failed to load monument:", error);
      } finally {
        setLoading(false);
      }
    };
    loadMonument();
  }, [slug]);

  if (loading) {
    return (
      <div className="container mx-auto p-6 space-y-8 animate-pulse">
        <div className="space-y-4">
          <Skeleton className="h-12 w-1/3 bg-stone-800" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 bg-stone-800" />
            <Skeleton className="h-6 w-24 bg-stone-800" />
            <Skeleton className="h-6 w-32 bg-stone-800" />
          </div>
        </div>
        <Skeleton className="h-10 w-full bg-stone-800" />
        <Skeleton className="h-[650px] w-full bg-stone-800 rounded-2xl" />
      </div>
    );
  }

  if (!monument) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h1 className="text-2xl text-stone-400">Monument not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy text-warmWhite pb-20">
      {/* Monument Header */}
      <div className="container mx-auto px-6 pt-10 pb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-stone-800/80 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-indigo-950/80 border-indigo-800 text-cyan-300 text-[10px] font-mono">
                3D Digital Twin Active
              </Badge>
              {monument.unesco_status && (
                <Badge variant="outline" className="border-blue-400 text-blue-400 bg-blue-400/10">UNESCO Heritage</Badge>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-sand mb-3">{monument.name}</h1>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="text-stone-400 mr-2">{monument.district}, {monument.state}</span>
              <Badge variant="outline" className="border-terracotta text-terracotta bg-terracotta/10">{monument.era}</Badge>
              <Badge variant="outline" className="border-gold text-gold bg-gold/10">{monument.dynasty}</Badge>
              <Badge variant="outline" className="border-stone-500 text-stone-300 bg-stone-800">{monument.damage_level.replace('_', ' ')} Damage</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Tabs — Defaulting to 3D Digital Twin View Dashboard */}
      <div className="container mx-auto px-6">
        <Tabs defaultValue="3d" className="w-full">
          <TabsList className="w-full justify-start bg-navy border-b border-stone-800/80 rounded-none h-auto p-0 flex-wrap gap-x-8 gap-y-4 mb-8">
            <TabsTrigger value="3d" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-cyan-400 data-[state=active]:text-cyan-300 rounded-none px-0 pb-2 text-stone-400 flex items-center gap-2">
              <Box className="w-4 h-4 text-cyan-400" /> 3D Digital Twin Dashboard
            </TabsTrigger>
            <TabsTrigger value="overview" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-terracotta data-[state=active]:text-sand rounded-none px-0 pb-2 text-stone-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Overview & History
            </TabsTrigger>
            <TabsTrigger value="timeline" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-terracotta data-[state=active]:text-sand rounded-none px-0 pb-2 text-stone-400 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Timeline
            </TabsTrigger>
            <TabsTrigger value="evidence" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-terracotta data-[state=active]:text-sand rounded-none px-0 pb-2 text-stone-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Evidence Explorer
            </TabsTrigger>
            <TabsTrigger value="confidence" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-terracotta data-[state=active]:text-sand rounded-none px-0 pb-2 text-stone-400 flex items-center gap-2">
              <Cpu className="w-4 h-4" /> AI Confidence
            </TabsTrigger>
            <TabsTrigger value="guide" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-terracotta data-[state=active]:text-sand rounded-none px-0 pb-2 text-stone-400 flex items-center gap-2">
              <Bot className="w-4 h-4" /> Gemini AI Guide
            </TabsTrigger>
          </TabsList>

          {/* 3D Digital Twin View Dashboard */}
          <TabsContent value="3d" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <div className="rounded-2xl overflow-hidden border border-stone-800 bg-stone-950 shadow-2xl relative">
              <DigitalTwinViewer slug={typeof slug === 'string' ? slug : 'konark-sun-temple'} />
            </div>
          </TabsContent>

          {/* Historical Overview */}
          <TabsContent value="overview" className="space-y-8 mt-0 focus-visible:outline-none focus-visible:ring-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="w-full h-[400px] md:h-[500px] relative rounded-2xl overflow-hidden group shadow-2xl border border-stone-800">
                  <img 
                    src={monument.hero_image_url || '/images/konark-hero.jpg'} 
                    alt={monument.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
                </div>
                
                <div className="prose prose-invert max-w-none">
                  <h2 className="text-2xl font-serif text-sand border-b border-stone-800 pb-2 mb-4">Historical Context</h2>
                  <p className="text-stone-300 leading-relaxed text-lg">{monument.historical_description || 'No description available.'}</p>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="bg-stone-900/50 border-stone-800 backdrop-blur-sm shadow-xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-serif text-sand mb-6">Key Facts</h3>
                    <dl className="space-y-4">
                      <div>
                        <dt className="text-sm text-stone-500 mb-1">Builder</dt>
                        <dd className="text-stone-200">{monument.builder || 'Unknown'}</dd>
                      </div>
                      <div>
                        <dt className="text-sm text-stone-500 mb-1">Architecture Style</dt>
                        <dd className="text-stone-200">{monument.architecture_style || 'N/A'}</dd>
                      </div>
                      <div>
                        <dt className="text-sm text-stone-500 mb-1">Construction</dt>
                        <dd className="text-stone-200">{monument.construction_year_start || monument.era}</dd>
                      </div>
                      <div>
                        <dt className="text-sm text-stone-500 mb-1">Current Status</dt>
                        <dd className="text-stone-200 capitalize">{monument.damage_level.replace('_', ' ')}</dd>
                      </div>
                    </dl>
                  </CardContent>
                </Card>

                <Card className="bg-stone-900/50 border-stone-800 backdrop-blur-sm shadow-xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-serif text-sand mb-4">Gallery</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {['/images/konark-hero.jpg', '/images/konark-reconstruction.jpg', '/images/taj-hero.jpg', '/images/hampi-hero.jpg'].map((img, i) => (
                        <div key={i} className="aspect-square relative rounded-lg overflow-hidden border border-stone-800 group">
                          <img src={img} alt={`Gallery image ${i+1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <Timeline monumentId={Number(monument.id)} />
          </TabsContent>

          <TabsContent value="evidence" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <EvidenceExplorer monumentId={Number(monument.id)} />
          </TabsContent>

          <TabsContent value="confidence" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <ConfidencePanel reconstructionId={monument.reconstruction?.id || monument.id} />
          </TabsContent>

          <TabsContent value="guide" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
            <HeritageGuide monumentSlug={monument.slug} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
