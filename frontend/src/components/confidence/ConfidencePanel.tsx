'use client';

import React, { useEffect, useState } from 'react';
import { fetchConfidence } from '@/lib/api';
import type { ConfidenceResponse, ConfidenceElement } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ConfidenceGauge from './ConfidenceGauge';
import { Info, CheckCircle, Clock, ChevronDown, BookOpen } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { DISCLAIMER_TEXT } from '@/lib/constants';

export default function ConfidencePanel({ reconstructionId }: { reconstructionId: number | string }) {
  const [data, setData] = useState<ConfidenceResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const res = await fetchConfidence(Number(reconstructionId));
        setData(res);
      } catch (error) {
        console.error("Error loading confidence data", error);
      } finally {
        setLoading(false);
      }
    };
    if (reconstructionId) loadData();
  }, [reconstructionId]);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex justify-center"><Skeleton className="h-48 w-48 rounded-full bg-stone-800" /></div>
        <Skeleton className="h-32 w-full bg-stone-800" />
        <Skeleton className="h-64 w-full bg-stone-800" />
      </div>
    );
  }

  if (!data) return <div>Failed to load confidence data.</div>;

  return (
    <div className="space-y-8">
      {/* Top Section: Overall Score and Methodology */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="flex flex-col items-center justify-center p-6 bg-stone-900/50 rounded-xl border border-stone-800">
          <h3 className="text-stone-400 mb-4 font-serif text-lg">Overall Reconstruction Confidence</h3>
          <ConfidenceGauge value={data.overall_confidence} size={200} strokeWidth={16} />
        </div>
        
        <div className="md:col-span-2">
          <Card className="bg-stone-900/30 border-stone-800 h-full">
            <CardHeader>
              <CardTitle className="text-lg text-sand font-serif flex items-center gap-2">
                <Info className="w-5 h-5 text-terracotta" /> Calculation Methodology
              </CardTitle>
            </CardHeader>
            <CardContent className="text-stone-300 text-sm space-y-4">
              <p>Our AI model generates probabilistic reconstructions based on a weighted scoring system to ensure historical integrity:</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-stone-950 p-3 rounded border border-stone-800 flex justify-between items-center">
                  <span>Evidence Density</span> <span className="font-mono text-terracotta">35%</span>
                </div>
                <div className="bg-stone-950 p-3 rounded border border-stone-800 flex justify-between items-center">
                  <span>Source Reliability</span> <span className="font-mono text-gold">25%</span>
                </div>
                <div className="bg-stone-950 p-3 rounded border border-stone-800 flex justify-between items-center">
                  <span>AI Model Certainty</span> <span className="font-mono text-blue-400">20%</span>
                </div>
                <div className="bg-stone-950 p-3 rounded border border-stone-800 flex justify-between items-center">
                  <span>Expert Validation</span> <span className="font-mono text-green-400">20%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Per Element Breakdown */}
      <div>
        <h3 className="text-2xl font-serif text-sand mb-6 border-b border-stone-800 pb-2">Element Breakdown</h3>
        <div className="space-y-4">
          {data.elements.map((el, idx) => (
            <ElementConfidenceCard key={el.element_name || idx} element={el} />
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-navy border border-terracotta/30 p-4 rounded-lg text-xs text-stone-400">
        <strong className="text-terracotta block mb-1">Important Notice:</strong>
        {DISCLAIMER_TEXT}
      </div>
    </div>
  );
}

function ElementConfidenceCard({ element }: { element: ConfidenceElement }) {
  const [isOpen, setIsOpen] = useState(false);
  
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    if (score >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="border border-stone-800 rounded-lg bg-stone-900/40 overflow-hidden"
    >
      <CollapsibleTrigger className="w-full">
        <div className="p-4 flex items-center justify-between hover:bg-stone-800/50 transition-colors">
          <div className="flex-1 text-left">
            <div className="flex items-center gap-3 mb-2">
              <h4 className="text-lg font-medium text-stone-200">{element.element_name}</h4>
              {element.expert_validated ? (
                <Badge variant="outline" className="border-green-800 text-green-400 bg-green-950/50 flex items-center gap-1 text-[10px]">
                  <CheckCircle className="w-3 h-3" /> Validated
                </Badge>
              ) : (
                <Badge variant="outline" className="border-amber-800 text-amber-400 bg-amber-950/50 flex items-center gap-1 text-[10px]">
                  <Clock className="w-3 h-3" /> Pending Review
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-48 h-2 bg-stone-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${getScoreColor(element.confidence_score)} transition-all duration-1000`} 
                  style={{ width: `${element.confidence_score}%` }}
                />
              </div>
              <span className="font-mono text-sm text-stone-400">{element.confidence_score}%</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-sm text-stone-500 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              {element.evidence_count} sources
            </div>
            <ChevronDown className={`w-5 h-5 text-stone-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </div>
        </div>
      </CollapsibleTrigger>
      
      <CollapsibleContent>
        <div className="p-4 pt-0 border-t border-stone-800/50 bg-stone-900/20">
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs mb-6">
            <div>
              <div className="text-stone-500 mb-1">Density Score</div>
              <div className="w-full h-1.5 bg-stone-800 rounded-full">
                <div className="h-full bg-terracotta rounded-full" style={{ width: `${element.evidence_density_score}%` }} />
              </div>
            </div>
            <div>
              <div className="text-stone-500 mb-1">Reliability Score</div>
              <div className="w-full h-1.5 bg-stone-800 rounded-full">
                <div className="h-full bg-gold rounded-full" style={{ width: `${element.source_reliability_score}%` }} />
              </div>
            </div>
            <div>
              <div className="text-stone-500 mb-1">AI Certainty</div>
              <div className="w-full h-1.5 bg-stone-800 rounded-full">
                <div className="h-full bg-blue-400 rounded-full" style={{ width: `${element.ai_model_certainty_score}%` }} />
              </div>
            </div>
            <div>
              <div className="text-stone-500 mb-1">Expert Score</div>
              <div className="w-full h-1.5 bg-stone-800 rounded-full">
                <div className="h-full bg-green-400 rounded-full" style={{ width: `${element.expert_validation_score}%` }} />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h5 className="text-xs uppercase tracking-wider text-stone-500 mb-2">Linked Evidence ({element.evidence_count})</h5>
            {/* Mock evidence listing for demonstration. In reality, we'd cross-reference evidence IDs */}
            <div className="text-sm text-stone-300 bg-stone-950 p-3 rounded border border-stone-800 flex justify-between items-center">
              <span>Primary Source Document (Required)</span>
              <Badge variant="outline" className="border-green-900 text-green-500">Primary</Badge>
            </div>
            {element.evidence_count > 1 && (
               <div className="text-sm text-stone-300 bg-stone-950 p-3 rounded border border-stone-800 flex justify-between items-center">
               <span>Supporting Architectural Analysis</span>
               <Badge variant="outline" className="border-amber-900 text-amber-500">Secondary</Badge>
             </div>
            )}
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
