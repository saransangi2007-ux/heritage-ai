"use client";

import { useState } from "react";
import Link from "next/link";
import { useMonuments } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Calendar, Building, Landmark } from "lucide-react";
import { motion } from "framer-motion";

export default function MonumentsPage() {
  const { data, isLoading } = useMonuments();
  const monuments = (data as any)?.monuments;
  const [searchTerm, setSearchTerm] = useState("");
  const [stateFilter, setStateFilter] = useState("all");

  const filteredMonuments = monuments?.filter((m: any) => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.dynasty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = stateFilter === "all" || m.state === stateFilter;
    return matchesSearch && matchesState;
  }) || [];

  const states: string[] = Array.from(new Set(monuments?.map((m: any) => m.state as string) || []));

  return (
    <div className="container mx-auto px-4 py-24 md:py-32">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-fraunces font-bold mb-4">Explore Monuments</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Discover our collection of AI-reconstructed heritage sites. Each digital twin is backed by verified archaeological evidence.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-12 bg-card p-4 rounded-xl border border-border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, dynasty, or location..." 
            className="pl-10 bg-background"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={stateFilter} onValueChange={(val) => setStateFilter(val || 'all')}>
          <SelectTrigger className="w-full md:w-[200px] bg-background">
            <SelectValue placeholder="State / Region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Regions</SelectItem>
            {states.map((state: string) => (
              <SelectItem key={state} value={state}>{state}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-full md:w-[200px] bg-background">
            <SelectValue placeholder="Damage Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Condition</SelectItem>
            <SelectItem value="severe">Severe</SelectItem>
            <SelectItem value="moderate">Moderate</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className="animate-pulse bg-muted/50 border-none h-[400px]" />
          ))}
        </div>
      ) : filteredMonuments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMonuments.map((monument: any, idx: number) => (
            <motion.div
              key={monument.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Link href={`/monuments/${monument.slug}`}>
                <Card className="h-full overflow-hidden hover:shadow-lg transition-all duration-300 group border-border/50 bg-card/50 backdrop-blur-sm cursor-pointer hover:border-primary/50">
                  <div className="h-48 relative bg-muted overflow-hidden">
                    <img 
                      src={monument.hero_image_url || '/images/konark-hero.jpg'} 
                      alt={monument.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                      <Badge variant={monument.damage_level === 'severe' || monument.damage_level === 'critical' ? 'destructive' : 'secondary'} className="shadow-sm backdrop-blur-md bg-background/80">
                        {monument.damage_level.charAt(0).toUpperCase() + monument.damage_level.slice(1)} Damage
                      </Badge>
                      {monument.unesco_status === 'Listed' && (
                        <Badge className="bg-blue-500/80 text-white backdrop-blur-md hover:bg-blue-600/80 border-none shadow-sm">
                          UNESCO
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold font-fraunces group-hover:text-primary transition-colors line-clamp-1">{monument.name}</h3>
                    </div>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary/70" />
                        <span>{monument.district}, {monument.state}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary/70" />
                        <span>{monument.era} ({monument.construction_year_start} - {monument.construction_year_end})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4 text-primary/70" />
                        <span>{monument.dynasty}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-card rounded-xl border border-border">
          <Landmark className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-bold mb-2">No monuments found</h3>
          <p className="text-muted-foreground">Try adjusting your filters or search term.</p>
          <Button variant="outline" className="mt-6" onClick={() => { setSearchTerm(""); setStateFilter("all"); }}>
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}
