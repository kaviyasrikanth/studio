'use client';

import * as React from 'react';
import { summarizeParkingRegulations } from '@/ai/flows/summarize-parking-regulations';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Skeleton } from './ui/skeleton';
import { BookOpen } from 'lucide-react';

interface RegulationSummaryProps {
  regulations: string;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function RegulationSummary({
  regulations,
  isOpen,
  onOpenChange,
}: RegulationSummaryProps) {
  const [summary, setSummary] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      const getSummary = async () => {
        setIsLoading(true);
        setError(null);
        setSummary(null);
        try {
          const result = await summarizeParkingRegulations({
            location: 'the selected area',
            parkingRegulations: regulations,
          });
          setSummary(result.summary);
        } catch (e) {
          console.error(e);
          setError('Could not generate summary. Please try again.');
        } finally {
          setIsLoading(false);
        }
      };
      getSummary();
    }
  }, [isOpen, regulations]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            Parking Regulation Summary
          </DialogTitle>
          <DialogDescription>
            AI-powered summary of the key parking rules. This is for convenience only, always check official signs.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-80 w-full pr-4">
            <div className="py-4 space-y-4">
            {isLoading && (
                <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            )}
            {error && <p className="text-destructive text-sm">{error}</p>}
            {summary && <p className="text-sm whitespace-pre-wrap">{summary}</p>}
            
            <div className="pt-4 mt-4 border-t">
                <h4 className="font-semibold text-sm mb-2">Full Regulations</h4>
                <p className="text-xs text-muted-foreground">{regulations}</p>
            </div>
            </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
