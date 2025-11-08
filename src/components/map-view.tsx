'use client';

import * as React from 'react';
import { Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import type { ParkingSpot } from '@/lib/types';
import { Car } from 'lucide-react';

interface MapViewProps {
  spots: ParkingSpot[];
  selectedSpot: ParkingSpot | null;
  onSelectSpot: (spot: ParkingSpot | null) => void;
}

export default function MapView({ spots, selectedSpot, onSelectSpot }: MapViewProps) {
  const mapRef = React.useRef(null);
  
  const center = { lat: 37.79, lng: -122.41 };

  return (
    <div className="w-full h-full">
      <Map
        ref={mapRef}
        defaultCenter={center}
        defaultZoom={14}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        mapId={'a7f5e821a73e63ae'}
        onClick={() => onSelectSpot(null)}
      >
        {spots.map((spot) => (
          <AdvancedMarker
            key={spot.id}
            position={spot.position}
            onClick={() => onSelectSpot(spot)}
          >
             <Pin
                background={spot.id === selectedSpot?.id ? 'hsl(var(--primary))' : spot.isAvailable ? 'hsl(var(--accent))' : 'hsl(var(--muted-foreground))'}
                borderColor={spot.id === selectedSpot?.id ? 'hsl(var(--primary))' : spot.isAvailable ? 'hsl(var(--accent))' : 'hsl(var(--muted-foreground))'}
                glyphColor={spot.id === selectedSpot?.id || spot.isAvailable ? '#fff' : '#ccc'}
              >
                  <Car className="w-6 h-6" />
              </Pin>
          </AdvancedMarker>
        ))}
      </Map>
    </div>
  );
}
