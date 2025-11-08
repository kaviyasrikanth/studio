'use client';

import * as React from 'react';
import { optimizeRoute } from '@/ai/flows/optimize-route-with-llm';
import type { OptimizeRouteOutput } from '@/ai/flows/optimize-route-with-llm';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Skeleton } from './ui/skeleton';
import { Route, Clock, FileText } from 'lucide-react';
import type { ParkingSpot } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { toast } from '@/hooks/use-toast';

interface RouteOptimizerProps {
  spot: ParkingSpot;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function RouteOptimizer({ spot, isOpen, onOpenChange }: RouteOptimizerProps) {
  const [preferences, setPreferences] = React.useState({
    avoidTolls: false,
    avoidHighways: false,
  });
  const [result, setResult] = React.useState<OptimizeRouteOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleOptimize = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    // Mock user location and traffic
    const startLocation = "User's current location (e.g., 1 Market St, San Francisco)";
    const trafficConditions = "Moderate traffic on main arteries, light on side streets.";
    const parkingAvailability = "The selected spot is currently available.";
    
    let userPreferences = "Prefer the fastest route.";
    if (preferences.avoidTolls) userPreferences += " Avoid toll roads.";
    if (preferences.avoidHighways) userPreferences += " Avoid highways.";

    try {
      const optimizedResult = await optimizeRoute({
        startLocation,
        endLocation: spot.address,
        trafficConditions,
        parkingAvailability,
        userPreferences
      });
      setResult(optimizedResult);
    } catch (e) {
      console.error(e);
      setError("Failed to optimize route. The AI model may be temporarily unavailable.");
      toast({
        title: "Error",
        description: "Failed to optimize route. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  // Reset state when dialog closes
  React.useEffect(() => {
    if (!isOpen) {
      setResult(null);
      setIsLoading(false);
      setError(null);
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Route className="h-6 w-6 text-primary" />
            Optimize Route to {spot.name}
          </DialogTitle>
          <DialogDescription>
            Select your preferences and our AI will find the best route for you.
          </DialogDescription>
        </DialogHeader>
        
        {!result && !isLoading && (
            <div className="py-4 space-y-4">
                <div className="flex items-center space-x-2">
                    <Checkbox id="avoidTolls" checked={preferences.avoidTolls} onCheckedChange={(checked) => setPreferences(p => ({...p, avoidTolls: !!checked}))} />
                    <Label htmlFor="avoidTolls">Avoid Toll Roads</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Checkbox id="avoidHighways" checked={preferences.avoidHighways} onCheckedChange={(checked) => setPreferences(p => ({...p, avoidHighways: !!checked}))} />
                    <Label htmlFor="avoidHighways">Avoid Highways</Label>
                </div>
            </div>
        )}

        {isLoading && (
            <div className="py-4 space-y-4">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-20 w-full" />
            </div>
        )}

        {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}

        {result && (
            <div className="py-4 space-y-4">
                <h3 className="font-semibold text-lg">Your Optimized Route</h3>
                <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-muted-foreground mt-0.5"/>
                        <div>
                            <p className="font-medium">Estimated Travel Time</p>
                            <p className="text-muted-foreground">{result.estimatedTravelTime}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-muted-foreground mt-0.5"/>
                        <div>
                            <p className="font-medium">Route Summary</p>
                            <p className="text-muted-foreground">{result.routeSummary}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <Route className="w-5 h-5 text-muted-foreground mt-0.5"/>
                        <div>
                            <p className="font-medium">Directions</p>
                            <p className="text-muted-foreground whitespace-pre-wrap">{result.optimizedRoute}</p>
                        </div>
                    </div>
                </div>
            </div>
        )}

        <DialogFooter>
          {!result ? (
            <Button onClick={handleOptimize} disabled={isLoading} className="w-full">
              {isLoading ? 'Optimizing...' : 'Find Best Route'}
            </Button>
          ) : (
             <Button onClick={() => onOpenChange(false)} className="w-full">Start Navigation (Simulated)</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
