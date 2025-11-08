'use client';

import * as React from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { Search, MapPin } from 'lucide-react';

import AppShell from '@/components/app-shell';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import MapView from '@/components/map-view';
import { mockParkingSpots } from '@/lib/data';
import type { ParkingSpot } from '@/lib/types';
import ParkingDetails from '@/components/parking-details';

export default function HomePage() {
  const [selectedSpot, setSelectedSpot] = React.useState<ParkingSpot | null>(null);
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  const handleSelectSpot = (spot: ParkingSpot | null) => {
    setSelectedSpot(spot);
    setIsSheetOpen(spot !== null);
  };

  const handleSheetOpenChange = (open: boolean) => {
    setIsSheetOpen(open);
    if (!open) {
      setSelectedSpot(null);
    }
  };
  
  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}>
      <AppShell>
        <div className="flex flex-col h-full">
          <header className="flex-shrink-0 border-b">
            <div className="p-4 flex items-center justify-between">
              <h1 className="text-2xl font-bold tracking-tight">Find Parking</h1>
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search for a location..." className="pl-10" />
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-hidden p-4">
            <Card className="h-full w-full overflow-hidden shadow-lg">
              <MapView spots={mockParkingSpots} onSelectSpot={handleSelectSpot} selectedSpot={selectedSpot} />
            </Card>
          </main>
        </div>
        {selectedSpot && (
          <ParkingDetails
            spot={selectedSpot}
            isOpen={isSheetOpen}
            onOpenChange={handleSheetOpenChange}
          />
        )}
      </AppShell>
    </APIProvider>
  );
}
