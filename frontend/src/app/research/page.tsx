'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Camera, PenTool, FileText, Globe, Building2, Search, ExternalLink } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { fetchEvidence } from '@/lib/api';

interface DynamicEvidence {
  id: number;
  title: string;
  type: string;
  monument: string;
  author: string;
  date: string;
  reliability: string;
  source_citation_or_url: string;
}

export default function ResearchPage() {
  const [researchList, setResearchList] = useState<DynamicEvidence[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [activeItem, setActiveItem] = useState<DynamicEvidence | null>(null);

  useEffect(() => {
    const loadAllEvidence = async () => {
      try {
        setLoading(true);
        // Fetch evidence for Konark (1), Taj Mahal (2), and Hampi (3)
        const [konarkData, tajData, hampiData] = await Promise.all([
          fetchEvidence(1).catch(() => []),
          fetchEvidence(2).catch(() => []),
          fetchEvidence(3).catch(() => [])
        ]);

        const combined: DynamicEvidence[] = [
          ...konarkData.map((e: any) => ({ ...e, monument: 'Konark Sun Temple', author: e.source_citation_or_url, date: e.date_or_era, reliability: e.reliability_tier })),
          ...tajData.map((e: any) => ({ ...e, monument: 'Taj Mahal', author: e.source_citation_or_url, date: e.date_or_era, reliability: e.reliability_tier })),
          ...hampiData.map((e: any) => ({ ...e, monument: 'Hampi Virupaksha Temple', author: e.source_citation_or_url, date: e.date_or_era, reliability: e.reliability_tier }))
        ];

        setResearchList(combined);
      } catch (error) {
        console.error("Failed to fetch research evidence:", error);
      } finally {
        setLoading(false);
      }
    };

    loadAllEvidence();
  }, []);

  const getIcon = (type: string) => {
    switch(type) {
      case 'photograph': return <Camera className="w-5 h-5" />;
      case 'sketch': return <PenTool className="w-5 h-5" />;
      case 'excavation_report': return <FileText className="w-5 h-5" />;
      case 'research_paper': return <FileText className="w-5 h-5" />;
      case 'unesco_report': return <Globe className="w-5 h-5" />;
      case 'architectural_comparison': return <Building2 className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const filtered = researchList.filter(item => {
    const matchesFilter = filter === 'all' || item.type === filter;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || 
                          item.monument.toLowerCase().includes(search.toLowerCase()) ||
                          item.author.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-navy text-warmWhite pb-20">
      <div className="bg-stone-950 border-b border-stone-800 pt-16 pb-12">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-serif text-sand mb-4">Research & Documentation</h1>
          <p className="text-stone-400 max-w-2xl text-lg">
            Access the foundational archaeological evidence, historical references, and excavation reports that drive our AI reconstruction models for Konark Sun Temple, Taj Mahal, and Hampi.
          </p>
          
          <div className="mt-8 flex flex-col md:flex-row gap-4 max-w-3xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-500" />
              <Input 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search research documents by title, monument, or author..." 
                className="pl-10 h-12 bg-stone-900 border-stone-800 text-stone-200 focus-visible:ring-terracotta"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="all" onValueChange={setFilter} className="w-full mb-8">
          <TabsList className="bg-stone-900 border border-stone-800 rounded-lg p-1 flex-wrap h-auto">
            <TabsTrigger value="all" className="data-[state=active]:bg-stone-800 data-[state=active]:text-sand text-stone-400">All Documents</TabsTrigger>
            <TabsTrigger value="photograph" className="data-[state=active]:bg-stone-800 data-[state=active]:text-sand text-stone-400">Photographs</TabsTrigger>
            <TabsTrigger value="sketch" className="data-[state=active]:bg-stone-800 data-[state=active]:text-sand text-stone-400">Sketches</TabsTrigger>
            <TabsTrigger value="excavation_report" className="data-[state=active]:bg-stone-800 data-[state=active]:text-sand text-stone-400">Reports</TabsTrigger>
            <TabsTrigger value="research_paper" className="data-[state=active]:bg-stone-800 data-[state=active]:text-sand text-stone-400">Papers</TabsTrigger>
            <TabsTrigger value="unesco_report" className="data-[state=active]:bg-stone-800 data-[state=active]:text-sand text-stone-400">UNESCO</TabsTrigger>
          </TabsList>
        </Tabs>

        {loading ? (
          <div className="text-center py-20 text-stone-500">Loading research database...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <Card 
                key={item.id} 
                onClick={() => setActiveItem(item)}
                className="bg-stone-900/40 border-stone-800 hover:border-stone-700 transition-colors flex flex-col cursor-pointer group"
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-stone-400 group-hover:text-terracotta transition-colors">
                      {getIcon(item.type)}
                    </div>
                    <Badge variant="outline" className={item.reliability === 'primary' ? 'border-green-900 text-green-500 bg-green-950' : 'border-amber-900 text-amber-500 bg-amber-950'}>
                      {item.reliability}
                    </Badge>
                  </div>
                  <h3 className="font-serif text-lg text-sand leading-tight line-clamp-2">{item.title}</h3>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="text-sm text-stone-400 space-y-1">
                    <p><span className="text-stone-500">Monument:</span> {item.monument}</p>
                    <p><span className="text-stone-500">Source:</span> {item.author}</p>
                    <p><span className="text-stone-500">Date:</span> {item.date}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        
        {!loading && filtered.length === 0 && (
          <div className="text-center py-20 text-stone-500 border border-dashed border-stone-800 rounded-lg">
            <p>No research documents found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Citation Detail Modal */}
      <Dialog open={!!activeItem} onOpenChange={() => setActiveItem(null)}>
        <DialogContent className="bg-stone-900 border-stone-800 text-stone-200 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-serif text-sand flex items-center gap-2">
              {activeItem && getIcon(activeItem.type)} {activeItem?.title}
            </DialogTitle>
            <DialogDescription className="text-stone-400">
              Verified Heritage Research Record
            </DialogDescription>
          </DialogHeader>
          {activeItem && (
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-4 text-xs bg-stone-950 p-4 rounded-lg border border-stone-800">
                <div>
                  <span className="text-stone-500 block mb-1">Monument</span>
                  <span className="font-semibold text-stone-200">{activeItem.monument}</span>
                </div>
                <div>
                  <span className="text-stone-500 block mb-1">Reliability Tier</span>
                  <span className={activeItem.reliability === 'primary' ? 'text-green-400 font-semibold' : 'text-amber-400 font-semibold'}>
                    {activeItem.reliability.toUpperCase()} SOURCE
                  </span>
                </div>
                <div>
                  <span className="text-stone-500 block mb-1">Date / Era</span>
                  <span className="text-stone-200 font-mono">{activeItem.date}</span>
                </div>
                <div>
                  <span className="text-stone-500 block mb-1">Citation Record</span>
                  <span className="text-stone-200 font-mono">{activeItem.author}</span>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setActiveItem(null)}
                  className="bg-stone-950 border-stone-800 text-stone-300 hover:bg-stone-800"
                >
                  Close
                </Button>
                <Button 
                  className="bg-terracotta hover:bg-terracotta/90 text-white"
                  onClick={() => {
                    window.open(`https://www.google.com/search?q=${encodeURIComponent(activeItem.title + ' ' + activeItem.author)}`, '_blank');
                  }}
                >
                  Search Archives <ExternalLink className="ml-2 w-3 h-3" />
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
