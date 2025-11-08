'use client';

import * as React from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { ParkingSpot } from '@/lib/types';
import { Separator } from './ui/separator';
import { Clock, Tag, Route, BookOpen, CreditCard } from 'lucide-react';
import RegulationSummary from './regulation-summary';
import RouteOptimizer from './route-optimizer';
import ReservationFlow from './reservation-flow';

interface ParkingDetailsProps {
  spot: ParkingSpot;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function ParkingDetails({ spot, isOpen, onOpenChange }: ParkingDetailsProps) {
  const [showRegulations, setShowRegulations] = React.useState(false);
  const [showRouteOptimizer, setShowRouteOptimizer] = React.useState(false);
  const [showReservation, setShowReservation] = React.useState(false);

  return (
    <>
      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetContent className="sm:max-w-lg w-full flex flex-col">
          <SheetHeader className="pr-8">
            <SheetTitle className="text-2xl font-bold">{spot.name}</SheetTitle>
            <SheetDescription>{spot.address}</SheetDescription>
            <div className="flex items-center gap-2 pt-2">
              <Badge variant={spot.isAvailable ? 'default' : 'destructive'} className="bg-green-500 hover:bg-green-600 text-white">
                {spot.isAvailable ? 'Available' : 'Occupied'}
              </Badge>
              <Badge variant="secondary">{spot.timeLimit ? `${spot.timeLimit} limit` : 'No time limit'}</Badge>
            </div>
          </SheetHeader>
          <div className="flex-1 py-6 space-y-4 text-sm overflow-y-auto">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-primary" />
                    <span className="font-medium">Price per hour</span>
                </div>
                <span className="font-bold text-lg text-primary">${spot.price.toFixed(2)}</span>
            </div>
            
            <Button variant="outline" className="w-full justify-start gap-3" onClick={() => setShowRegulations(true)}>
                <BookOpen className="w-5 h-5 text-accent" />
                <span>View Parking Regulations</span>
            </Button>
          </div>
          <SheetFooter className="mt-auto">
            <div className="w-full space-y-2">
              <Button size="lg" className="w-full" onClick={() => setShowRouteOptimizer(true)}>
                <Route className="mr-2 h-5 w-5" />
                Get Directions
              </Button>
              <Button size="lg" variant="secondary" className="w-full" disabled={!spot.isAvailable} onClick={() => setShowReservation(true)}>
                <Tag className="mr-2 h-5 w-5" />
                Reserve Spot
              </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <RegulationSummary
        regulations={spot.regulations}
        isOpen={showRegulations}
        onOpenChange={setShowRegulations}
      />
      <RouteOptimizer
        spot={spot}
        isOpen={showRouteOptimizer}
        onOpenChange={setShowRouteOptimizer}
      />
       <ReservationFlow
        spot={spot}
        isOpen={showReservation}
        onOpenChange={setShowReservation}
      />
    </>
  );
}
