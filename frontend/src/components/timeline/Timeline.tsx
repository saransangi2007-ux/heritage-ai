'use client';

import React, { useEffect, useState } from 'react';
import { fetchTimeline } from '@/lib/api';
import type { TimelineEvent } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Calendar, AlertTriangle, Hammer, ShieldAlert, Sparkles, Clock } from 'lucide-react';

export default function Timeline({ monumentId }: { monumentId: number | string }) {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        setLoading(true);
        const data = await fetchTimeline(Number(monumentId));
        setEvents(data);
      } catch (error) {
        console.error("Error loading timeline:", error);
      } finally {
        setLoading(false);
      }
    };
    if (monumentId) loadEvents();
  }, [monumentId]);

  if (loading) {
    return (
      <div className="space-y-8 p-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex gap-4">
            <Skeleton className="w-12 h-12 rounded-full bg-stone-800 flex-shrink-0" />
            <div className="space-y-2 w-full">
              <Skeleton className="h-6 w-32 bg-stone-800" />
              <Skeleton className="h-24 w-full bg-stone-800" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="text-center py-12 text-stone-500">
        <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No timeline events recorded for this monument.</p>
      </div>
    );
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'construction': return <Hammer className="w-4 h-4 text-green-400" />;
      case 'war': return <ShieldAlert className="w-4 h-4 text-red-400" />;
      case 'disaster': return <AlertTriangle className="w-4 h-4 text-orange-400" />;
      case 'restoration': return <Sparkles className="w-4 h-4 text-teal-400" />;
      default: return <Calendar className="w-4 h-4 text-stone-400" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'construction': return 'border-green-500/50 bg-green-950/30 text-green-400';
      case 'war': return 'border-red-500/50 bg-red-950/30 text-red-400';
      case 'disaster': return 'border-orange-500/50 bg-orange-950/30 text-orange-400';
      case 'restoration': return 'border-teal-500/50 bg-teal-950/30 text-teal-400';
      default: return 'border-stone-500/50 bg-stone-800/30 text-stone-400';
    }
  };

  return (
    <div className="relative py-8">
      {/* Center Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-stone-800 transform md:-translate-x-1/2"></div>
      
      <div className="space-y-12">
        {events.map((event, index) => (
          <motion.div 
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`flex flex-col md:flex-row relative ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Timeline Dot */}
            <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-navy border-2 border-stone-700 transform -translate-x-1/2 mt-1 md:mt-0 flex items-center justify-center z-10 shadow-lg">
              {getEventIcon(event.event_type)}
            </div>

            {/* Content Box */}
            <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
              <div className="bg-stone-900/50 backdrop-blur-sm border border-stone-800 rounded-xl p-6 hover:bg-stone-900 transition-colors group cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <Badge variant="outline" className={`font-mono ${getEventColor(event.event_type)}`}>
                    {event.year_or_era}
                  </Badge>
                  <span className="text-xs text-stone-500 uppercase tracking-wider">{event.event_type}</span>
                </div>
                <h3 className="text-xl font-serif text-sand mb-2 group-hover:text-terracotta transition-colors">{event.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{event.description}</p>
                
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
