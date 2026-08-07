'use client';

import React, { useEffect, useState } from 'react';
import { fetchEvidence } from '@/lib/api';
import type { EvidenceSource } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Camera, PenTool, FileText, Globe, Building2, ExternalLink, Filter } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export default function EvidenceExplorer({ monumentId }: { monumentId: number | string }) {
  const [evidence, setEvidence] = useState<EvidenceSource[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<EvidenceSource | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchEvidence(Number(monumentId));
        setEvidence(data);
      } catch (error) {
        console.error("Error loading evidence:", error);
      } finally {
        setLoading(false);
      }
    };
    if (monumentId) loadData();
  }, [monumentId]);

  const filteredEvidence = filterType === 'all' 
    ? evidence 
    : evidence.filter(e => e.type === filterType);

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

  const getTypeLabel = (type: string) => {
    return type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const handleViewSource = (item: EvidenceSource) => {
    const target = item.source_citation_or_url;
    if (target && (target.startsWith('http://') || target.startsWith('https://'))) {
      window.open(target, '_blank', 'noopener,noreferrer');
    } else {
      setActiveItem(item);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-stone-900/50 p-4 rounded-lg border border-stone-800">
        <div className="flex items-center gap-2 mb-4 sm:mb-0 text-stone-300">
          <Filter className="w-4 h-4" />
          <span className="font-medium">Filter Evidence</span>
        </div>
        <Select value={filterType} onValueChange={(val) => setFilterType((val as any) || 'all')}>
          <SelectTrigger className="w-[250px] bg-stone-950 border-stone-800 text-stone-300">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent className="bg-stone-900 border-stone-800 text-stone-300">
            <SelectItem value="all">All Evidence Types</SelectItem>
            <SelectItem value="photograph">Photographs</SelectItem>
            <SelectItem value="sketch">Sketches / Drawings</SelectItem>
            <SelectItem value="excavation_report">Excavation Reports</SelectItem>
            <SelectItem value="research_paper">Research Papers</SelectItem>
            <SelectItem value="unesco_report">UNESCO Reports</SelectItem>
            <SelectItem value="architectural_comparison">Architectural Comparisons</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1,2,3,4].map(i => (
            <Card key={i} className="bg-stone-900/30 border-stone-800">
              <CardHeader><Skeleton className="h-6 w-3/4 bg-stone-800" /></CardHeader>
              <CardContent><Skeleton className="h-20 w-full bg-stone-800" /></CardContent>
            </Card>
          ))}
        </div>
      ) : filteredEvidence.length === 0 ? (
        <div className="text-center py-20 text-stone-500 border border-dashed border-stone-800 rounded-lg">
          <p>No evidence found matching the selected criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredEvidence.map((item) => (
            <Card key={item.id} className="bg-stone-900/40 border-stone-800 hover:border-stone-700 transition-colors flex flex-col">
              <CardHeader className="pb-3 flex flex-row items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-stone-400 text-sm mb-2">
                    {getIcon(item.type)}
                    <span className="uppercase tracking-wider text-[10px] font-semibold">{getTypeLabel(item.type)}</span>
                  </div>
                  <h3 className="font-serif text-lg text-sand leading-tight">{item.title}</h3>
                </div>
                {item.reliability_tier === 'primary' ? (
                  <Badge className="bg-green-900/30 text-green-400 border border-green-800/50 shrink-0">Primary</Badge>
                ) : (
                  <Badge className="bg-amber-900/30 text-amber-400 border border-amber-800/50 shrink-0">Secondary</Badge>
                )}
              </CardHeader>
              <CardContent className="flex-1 pb-4">
                <div className="text-xs text-stone-500 flex items-center gap-2">
                  <span className="bg-stone-950 px-2 py-1 rounded">Date: {item.date_or_era}</span>
                </div>
              </CardContent>
              <CardFooter className="pt-0 flex justify-between items-center border-t border-stone-800/50 mt-4 pt-4">
                <div className="text-xs text-stone-400">
                  <span className="text-stone-500">Source:</span> {item.source_citation_or_url}
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleViewSource(item)}
                  className="text-stone-300 hover:text-white hover:bg-stone-800 h-8"
                >
                  View Source <ExternalLink className="ml-2 w-3 h-3" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Citation Inspector Modal */}
      <Dialog open={!!activeItem} onOpenChange={() => setActiveItem(null)}>
        <DialogContent className="bg-stone-900 border-stone-800 text-stone-200 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-serif text-sand flex items-center gap-2">
              {activeItem && getIcon(activeItem.type)} {activeItem?.title}
            </DialogTitle>
            <DialogDescription className="text-stone-400">
              Verified Evidence Document Record
            </DialogDescription>
          </DialogHeader>
          {activeItem && (
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-4 text-xs bg-stone-950 p-4 rounded-lg border border-stone-800">
                <div>
                  <span className="text-stone-500 block mb-1">Document Type</span>
                  <span className="font-semibold text-stone-200 capitalize">{getTypeLabel(activeItem.type)}</span>
                </div>
                <div>
                  <span className="text-stone-500 block mb-1">Reliability Tier</span>
                  <span className={activeItem.reliability_tier === 'primary' ? 'text-green-400 font-semibold' : 'text-amber-400 font-semibold'}>
                    {activeItem.reliability_tier.toUpperCase()} SOURCE
                  </span>
                </div>
                <div>
                  <span className="text-stone-500 block mb-1">Date / Era</span>
                  <span className="text-stone-200 font-mono">{activeItem.date_or_era}</span>
                </div>
                <div>
                  <span className="text-stone-500 block mb-1">Citation Record</span>
                  <span className="text-stone-200 font-mono">{activeItem.source_citation_or_url}</span>
                </div>
              </div>

              <div className="bg-stone-950/60 p-4 rounded-lg border border-stone-800 text-xs space-y-2">
                <p className="text-stone-300 font-semibold">Archival & Research Notes:</p>
                <p className="text-stone-400 leading-relaxed">
                  This document serves as a verified input source for our 3D Digital Twin neural reconstruction pipeline. 
                  Used in calculating overall evidence density (35%) and source reliability (25%).
                </p>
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
                    window.open(`https://www.google.com/search?q=${encodeURIComponent(activeItem.title + ' ' + activeItem.source_citation_or_url)}`, '_blank');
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
