import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

interface MapProps {
  origin?: string;
  destination?: string;
  showRoute?: boolean;
}

export const Map: React.FC<MapProps> = ({ origin, destination, showRoute }) => {
  return (
    <div className="absolute inset-0 bg-[#e5e3df] overflow-hidden">
      {/* Mock Map Background - Using a stylized grid/pattern to mimic a map */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Mock Streets */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-full h-2 bg-white/50 -rotate-12" />
        <div className="absolute top-1/2 left-0 w-full h-2 bg-white/50 rotate-6" />
        <div className="absolute top-0 left-1/3 w-2 h-full bg-white/50 rotate-12" />
        <div className="absolute top-0 left-2/3 w-2 h-full bg-white/50 -rotate-6" />
      </div>

      {/* Mock Cars */}
      {!showRoute && (
        <>
          <div className="absolute top-[40%] left-[30%] animate-pulse">
            <div className="w-8 h-12 bg-white rounded-sm shadow-md flex items-center justify-center rotate-45">
              <div className="w-6 h-8 bg-zinc-800 rounded-sm" />
            </div>
          </div>
          <div className="absolute top-[60%] left-[70%] animate-pulse delay-75">
            <div className="w-8 h-12 bg-white rounded-sm shadow-md flex items-center justify-center -rotate-12">
              <div className="w-6 h-8 bg-zinc-800 rounded-sm" />
            </div>
          </div>
          <div className="absolute top-[20%] left-[60%] animate-pulse delay-150">
            <div className="w-8 h-12 bg-white rounded-sm shadow-md flex items-center justify-center rotate-[160deg]">
              <div className="w-6 h-8 bg-zinc-800 rounded-sm" />
            </div>
          </div>
        </>
      )}

      {/* Route and Markers */}
      {showRoute && (
        <div className="absolute inset-0">
          {/* Origin Marker */}
          <div className="absolute top-[60%] left-[65%] -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="relative">
              <div className="bg-[#00E676] p-2 rounded-full shadow-lg border-2 border-white">
                <Navigation className="w-5 h-5 text-white fill-current" />
              </div>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#00E676] rotate-45" />
            </div>
          </div>

          {/* Destination Marker */}
          <div className="absolute top-[25%] left-[35%] -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="relative">
              <div className="bg-zinc-900 p-2 rounded-full shadow-lg border-2 border-white">
                <MapPin className="w-5 h-5 text-white fill-current" />
              </div>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-zinc-900 rotate-45" />
            </div>
          </div>

          {/* Route Line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d="M 65% 60% L 60% 55% L 50% 55% L 50% 45% L 40% 45% L 40% 35% L 35% 25%"
              stroke="black"
              strokeWidth="3"
              fill="none"
              strokeLinejoin="round"
              strokeLinecap="round"
              className="opacity-80"
              style={{
                vectorEffect: 'non-scaling-stroke'
              }}
            />
          </svg>
        </div>
      )}

      {/* Google Logo Placeholder */}
      <div className="absolute bottom-4 left-4 opacity-50 font-bold text-zinc-600">
        Google
      </div>
    </div>
  );
};
