'use client';

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Fix Leaflet icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Icon for Heritage Sites
const heritageIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const defaultIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-grey.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const MONUMENTS = [
  { id: '1', name: 'Sun Temple, Konark', slug: 'konark-sun-temple', lat: 19.8876, lng: 86.0945, state: 'Odisha', era: '13th Century', status: 'ruined', unesco: true, active: true },
  { id: '2', name: 'Taj Mahal, Agra', slug: 'taj-mahal', lat: 27.1751, lng: 78.0421, state: 'Uttar Pradesh', era: '17th Century', status: 'intact', unesco: true, active: true },
  { id: '3', name: 'Vijaya Vittala, Hampi', slug: 'hampi-virupaksha', lat: 15.3350, lng: 76.4620, state: 'Karnataka', era: '15th Century', status: 'ruined', unesco: true, active: true },
  { id: '4', name: 'Khajuraho Group', slug: 'khajuraho', lat: 24.8318, lng: 79.9199, state: 'Madhya Pradesh', era: '11th Century', status: 'partially_ruined', unesco: true, active: true },
  { id: '5', name: 'Sanchi Stupa', slug: 'sanchi-stupa', lat: 23.4793, lng: 77.7397, state: 'Madhya Pradesh', era: '3rd Century BCE', status: 'restored', unesco: true, active: true },
  { id: '6', name: 'Mahabodhi Temple', slug: 'mahabodhi', lat: 24.6961, lng: 84.9911, state: 'Bihar', era: '3rd Century BCE', status: 'restored', unesco: true, active: true }
];

export default function MapPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-navy"></div>;

  return (
    <div className="relative w-full" style={{ height: 'calc(100vh - 64px)' }}>
      {/* Map Overlay UI */}
      <div className="absolute top-4 left-4 z-[1000] w-80 space-y-4">
        <div className="bg-stone-900/90 backdrop-blur-md p-4 rounded-xl border border-stone-800 shadow-xl">
          <h2 className="text-xl font-serif text-sand mb-4">Heritage Map</h2>
          
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
            <Input 
              placeholder="Search monuments..." 
              className="pl-9 bg-stone-950 border-stone-800 text-stone-200"
            />
          </div>

          <div className="space-y-3">
            <Select defaultValue="all">
              <SelectTrigger className="w-full bg-stone-950 border-stone-800 text-stone-300">
                <SelectValue placeholder="Filter by State" />
              </SelectTrigger>
              <SelectContent className="bg-stone-900 border-stone-800 text-stone-300">
                <SelectItem value="all">All States</SelectItem>
                <SelectItem value="odisha">Odisha</SelectItem>
                <SelectItem value="karnataka">Karnataka</SelectItem>
                <SelectItem value="mp">Madhya Pradesh</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all">
              <SelectTrigger className="w-full bg-stone-950 border-stone-800 text-stone-300">
                <SelectValue placeholder="Damage Level" />
              </SelectTrigger>
              <SelectContent className="bg-stone-900 border-stone-800 text-stone-300">
                <SelectItem value="all">Any Status</SelectItem>
                <SelectItem value="ruined">Ruined</SelectItem>
                <SelectItem value="partially">Partially Ruined</SelectItem>
                <SelectItem value="intact">Intact</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="bg-stone-900/90 backdrop-blur-md p-3 rounded-xl border border-stone-800 shadow-xl text-xs text-stone-400">
          <div className="flex items-center gap-2 mb-2">
            <img src={heritageIcon.options.iconUrl} alt="gold marker" className="w-4 h-6" />
            <span>Digital Twin Available</span>
          </div>
          <div className="flex items-center gap-2">
            <img src={defaultIcon.options.iconUrl} alt="grey marker" className="w-4 h-6" />
            <span>Data Pending</span>
          </div>
        </div>
      </div>

      <MapContainer 
        center={[20.5937, 78.9629]} 
        zoom={5} 
        style={{ height: '100%', width: '100%', background: '#0f172a' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {MONUMENTS.map(monument => (
          <Marker 
            key={monument.id}
            position={[monument.lat, monument.lng]}
            icon={monument.active ? heritageIcon : defaultIcon}
          >
            <Popup className="heritage-popup">
              <div className="p-1 min-w-[200px]">
                <h3 className="font-serif text-lg font-bold text-navy mb-1">{monument.name}</h3>
                <p className="text-sm text-stone-600 mb-2">{monument.state}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  <Badge variant="outline" className="text-[10px] py-0">{monument.era}</Badge>
                  {monument.unesco && <Badge variant="outline" className="text-[10px] py-0 bg-blue-50 text-blue-600 border-blue-200">UNESCO</Badge>}
                </div>
                {monument.active ? (
                  <Link href={`/monuments/${monument.slug}`} className="block w-full text-center bg-navy hover:bg-navy/90 text-white text-sm py-2 rounded transition-colors">
                    View Digital Twin →
                  </Link>
                ) : (
                  <div className="block w-full text-center bg-stone-200 text-stone-500 text-sm py-2 rounded">
                    Digitization Pending
                  </div>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
