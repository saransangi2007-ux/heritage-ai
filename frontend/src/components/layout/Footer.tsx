'use client';

import Link from "next/link";
import { DISCLAIMER_TEXT } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sparkles, ShieldCheck, FileText, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-stone-800/80 bg-stone-950 text-stone-300 mt-auto relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gradient-to-tr from-terracotta/10 via-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="container mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-tight text-sand">
                HeritageVerse <span className="text-terracotta text-sm font-sans font-normal ml-1">AI</span>
              </span>
            </Link>
            <p className="text-xs text-stone-400 leading-relaxed">
              Preserving and restoring India&apos;s ancient architectural marvels through multi-modal AI digital twins, photorealistic 3D modeling, and grounded historical evidence.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              <Badge variant="outline" className="text-[10px] bg-stone-900 border-stone-800 text-stone-400">Three.js 3D</Badge>
              <Badge variant="outline" className="text-[10px] bg-stone-900 border-stone-800 text-stone-400">FastAPI RAG</Badge>
              <Badge variant="outline" className="text-[10px] bg-stone-900 border-stone-800 text-stone-400">ASI Grounded</Badge>
            </div>
          </div>
          
          {/* Quick Navigation */}
          <div>
            <h4 className="font-serif text-sm font-semibold text-sand mb-4 uppercase tracking-wider">Monuments & Twins</h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><Link href="/monuments/taj-mahal" className="hover:text-sand transition-colors flex items-center gap-1.5">🕌 Taj Mahal, Agra</Link></li>
              <li><Link href="/monuments/konark-sun-temple" className="hover:text-sand transition-colors flex items-center gap-1.5">☀️ Sun Temple, Konark</Link></li>
              <li><Link href="/monuments/hampi-virupaksha" className="hover:text-sand transition-colors flex items-center gap-1.5">🛕 Virupaksha, Hampi</Link></li>
              <li><Link href="/monuments/khajuraho" className="hover:text-sand transition-colors flex items-center gap-1.5">🏛️ Kandariya, Khajuraho</Link></li>
              <li><Link href="/monuments/sanchi-stupa" className="hover:text-sand transition-colors flex items-center gap-1.5">⭕ Great Stupa, Sanchi</Link></li>
            </ul>
          </div>

          {/* Research & GIS */}
          <div>
            <h4 className="font-serif text-sm font-semibold text-sand mb-4 uppercase tracking-wider">Explore Platform</h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><Link href="/monuments" className="hover:text-sand transition-colors">All 6 Digital Twins</Link></li>
              <li><Link href="/compare" className="hover:text-sand transition-colors">Before & After Slider</Link></li>
              <li><Link href="/map" className="hover:text-sand transition-colors">GIS Spatial Map</Link></li>
              <li><Link href="/research" className="hover:text-sand transition-colors">Evidence Document Inspector</Link></li>
              <li><Link href="/admin" className="hover:text-sand transition-colors">Conservation Admin</Link></li>
            </ul>
          </div>

          {/* Research Updates Subscription */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold text-sand mb-1 uppercase tracking-wider">AI Heritage Dispatch</h4>
            <p className="text-xs text-stone-400">Receive new 3D reconstruction reports and ASI archaeological findings.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <Input 
                placeholder="Enter work email..." 
                className="bg-stone-900 border-stone-800 text-stone-200 text-xs h-9 rounded-lg"
              />
              <Button size="sm" className="bg-terracotta hover:bg-terracotta/90 text-white h-9 px-3 rounded-lg">
                <Send className="w-3.5 h-3.5" />
              </Button>
            </form>
          </div>

        </div>

        {/* Bottom Bar & Legal Disclaimer */}
        <div className="pt-8 border-t border-stone-900 text-xs text-stone-400 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} HeritageVerse AI. Archaeological Survey of India & UNESCO Alignment.</p>
          <p className="max-w-xl text-center md:text-right text-[11px] italic text-stone-400">
            <span className="font-semibold text-stone-300">Evidence Disclaimer</span>: {DISCLAIMER_TEXT}
          </p>
        </div>
      </div>
    </footer>
  );
}
