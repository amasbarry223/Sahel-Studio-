'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { ExternalLink, Navigation } from 'lucide-react';

// Sahel Studio coordinates (Hamdallaye ACI 2000, Bamako)
const position: [number, number] = [12.6392, -8.0029];

// Custom crimson marker icon
const customIcon = L.divIcon({
  html: `
    <div style="
      width: 40px; height: 40px;
      background: #be302d;
      border: 3px solid #fff;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      box-shadow: 0 4px 12px rgba(190, 48, 45, 0.5);
      display: flex; align-items: center; justify-content: center;
    ">
      <svg style="transform: rotate(45deg);" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    </div>
  `,
  className: 'custom-marker',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -44],
});

export default function MapSection() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    // Load Leaflet CSS dynamically
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: position,
      zoom: 15,
      scrollWheelZoom: true,
      zoomControl: false,
      attributionControl: false,
    });

    // Dark tile layer (CARTO dark matter)
    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 19,
      }
    ).addTo(map);

    // Custom marker with popup
    const marker = L.marker(position, { icon: customIcon }).addTo(map);
    marker.bindPopup(
      `<div style="min-width:180px">
        <strong style="color:#be302d;font-size:15px;display:block;margin-bottom:4px">Sahel Studio</strong>
        <p style="color:#aaa;margin-bottom:2px">Hamdallaye ACI 2000</p>
        <p style="color:#aaa;margin-bottom:2px">Bamako, Mali</p>
        <p style="color:#666;font-size:12px">+223 83 21 66 73</p>
      </div>`,
      { closeButton: false, className: 'custom-popup' }
    );

    // Auto-open popup
    setTimeout(() => marker.openPopup(), 800);

    // Zoom control top-right
    L.control.zoom({ position: 'topright' }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  return (
    <div className="relative rounded-xl overflow-hidden border border-gray-800 shadow-sm">
      {/* Map container */}
      <div ref={mapContainerRef} style={{ height: '420px', width: '100%' }} />

      {/* Overlay controls */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-[1000] pointer-events-none">
        {/* Location badge */}
        <div className="pointer-events-auto bg-[#0a0a0a]/90 backdrop-blur-md rounded-lg px-4 py-2.5 shadow-lg border border-gray-700/50">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-crimson animate-pulse" />
            <span className="text-white text-sm font-semibold">Sahel Studio</span>
            <span className="text-gray-500 text-xs hidden sm:inline">— Bamako, Mali</span>
          </div>
        </div>
        {/* Action buttons */}
        <div className="flex gap-2 pointer-events-auto">
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=12.6392,-8.0029"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0a0a0a]/90 backdrop-blur-md rounded-lg p-2.5 shadow-lg border border-gray-700/50 text-gray-400 hover:text-crimson transition-colors"
            title="Itinéraire"
          >
            <Navigation className="w-4 h-4" />
          </a>
          <a
            href="https://maps.google.com/maps?q=12.6392,-8.0029&z=16"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0a0a0a]/90 backdrop-blur-md rounded-lg p-2.5 shadow-lg border border-gray-700/50 text-gray-400 hover:text-crimson transition-colors"
            title="Ouvrir dans Google Maps"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Attribution */}
      <div className="absolute bottom-1 right-2 z-[1000]">
        <span className="text-[9px] text-gray-600">
          © OpenStreetMap © CARTO
        </span>
      </div>
    </div>
  );
}
