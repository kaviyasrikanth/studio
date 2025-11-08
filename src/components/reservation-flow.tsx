'use client';

import * as React from 'react';
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import type { ParkingSpot } from '@/lib/types';
import { Tag, CreditCard, PartyPopper } from 'lucide-react';

const reservationSchema = z.object({
  duration: z.string().min(1, { message: "Please select a duration." }),
});

const paymentSchema = z.object({
  cardNumber: z.string().length(16, "Card number must be 16 digits."),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Invalid expiry date (MM/YY)."),
  cvv: z.string().length(3, "CVV must be 3 digits."),
});

type ReservationFlowProps = {
  spot: ParkingSpot;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function ReservationFlow({ spot, isOpen, onOpenChange }: ReservationFlowProps) {
  const [step, setStep] = React.useState<'reservation' | 'payment' | 'confirmation'>('reservation');
  const [cost, setCost] = React.useState(0);

  const reservationForm = useForm<z.infer<typeof reservationSchema>>({
    resolver: zodResolver(reservationSchema),
  });

  const paymentForm = useForm<z.infer<typeof paymentSchema>>({
    resolver: zodResolver(paymentSchema),
  });

  const handleReservationSubmit = (values: z.infer<typeof reservationSchema>) => {
    const hours = parseInt(values.duration, 10);
    setCost(hours * spot.price);
    setStep('payment');
  };

  const handlePaymentSubmit = async (values: z.infer<typeof paymentSchema>) => {
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStep('confirmation');
  };

  const resetFlow = () => {
    reservationForm.reset();
    paymentForm.reset();
    setStep('reservation');
    onOpenChange(false);
  };
  
  React.useEffect(() => {
    if (!isOpen) {
      // Delay reset to allow closing animation to finish
      setTimeout(() => {
        reservationForm.reset();
        paymentForm.reset();
        setStep('reservation');
      }, 300);
    }
  }, [isOpen, reservationForm, paymentForm]);

  const renderContent = () => {
    switch (step) {
      case 'reservation':
        return (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2"><Tag className="h-6 w-6 text-primary" />Reserve Spot at {spot.name}</DialogTitle>
              <DialogDescription>Select your parking duration. The spot will be held for you.</DialogDescription>
            </DialogHeader>
            <Form {...reservationForm}>
              <form onSubmit={reservationForm.handleSubmit(handleReservationSubmit)} className="space-y-4 py-4">
                <FormField
                  control={reservationForm.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select hours" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8].map(h => <SelectItem key={h} value={`${h}`}>{h} hour{h > 1 ? 's' : ''}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button type="submit" className="w-full">Proceed to Payment</Button>
                </DialogFooter>
              </form>
            </Form>
          </>
        );
      case 'payment':
        return (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2"><CreditCard className="h-6 w-6 text-primary" />Payment</DialogTitle>
              <DialogDescription>Total cost: <span className="font-bold text-primary">${cost.toFixed(2)}</span>. Please enter your payment details.</DialogDescription>
            </DialogHeader>
            <Form {...paymentForm}>
              <form onSubmit={paymentForm.handleSubmit(handlePaymentSubmit)} className="space-y-4 py-4">
                <FormField control={paymentForm.control} name="cardNumber" render={({ field }) => (<FormItem><FormLabel>Card Number</FormLabel><FormControl><Input placeholder="0000 0000 0000 0000" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <div className="flex gap-4">
                  <FormField control={paymentForm.control} name="expiryDate" render={({ field }) => (<FormItem className="flex-1"><FormLabel>Expiry (MM/YY)</FormLabel><FormControl><Input placeholder="MM/YY" {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={paymentForm.control} name="cvv" render={({ field }) => (<FormItem className="flex-1"><FormLabel>CVV</FormLabel><FormControl><Input placeholder="123" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                <DialogFooter>
                  <Button type="button" variant="ghost" onClick={() => setStep('reservation')}>Back</Button>
                  <Button type="submit" className="w-full" disabled={paymentForm.formState.isSubmitting}>{paymentForm.formState.isSubmitting ? 'Processing...' : `Pay $${cost.toFixed(2)}`}</Button>
                </DialogFooter>
              </form>
            </Form>
          </>
        );
      case 'confirmation':
        return (
          <>
            <DialogHeader className="text-center">
                <div className="mx-auto bg-green-100 rounded-full p-4 w-fit">
                    <PartyPopper className="h-10 w-10 text-green-600" />
                </div>
                <DialogTitle className="text-2xl pt-4">Reservation Confirmed!</DialogTitle>
                <DialogDescription>
                    Your parking spot at <span className="font-semibold text-primary">{spot.name}</span> is reserved.
                    <br/>
                    A confirmation has been sent to your email.
                </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button onClick={resetFlow} className="w-full">Done</Button>
            </DialogFooter>
          </>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">{renderContent()}</DialogContent>
    </Dialog>
  );
}
