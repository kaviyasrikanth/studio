'use client';

import { Calendar, Clock, CreditCard, MapPin } from 'lucide-react';
import AppShell from '@/components/app-shell';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockReservations } from '@/lib/data';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

export default function ReservationsPage() {
  const upcomingReservations = mockReservations.filter(
    (r) => r.endTime > new Date()
  );
  const pastReservations = mockReservations.filter(
    (r) => r.endTime <= new Date()
  );

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        <header className="flex-shrink-0 border-b">
          <div className="p-4">
            <h1 className="text-2xl font-bold tracking-tight">My Reservations</h1>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6 space-y-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Upcoming Reservations</h2>
            {upcomingReservations.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {upcomingReservations.map((reservation) => (
                  <Card key={reservation.id} className="shadow-md hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        {reservation.spotName}
                        <Badge>Upcoming</Badge>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 pt-1">
                        <MapPin className="w-4 h-4" /> {reservation.spotAddress}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>{format(reservation.startTime, 'MMM d, yyyy')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>
                          {format(reservation.startTime, 'p')} - {format(reservation.endTime, 'p')}
                        </span>
                      </div>
                       <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-muted-foreground" />
                        <span>Paid: ${reservation.cost.toFixed(2)}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">You have no upcoming reservations.</p>
            )}
          </div>
           <div>
            <h2 className="text-xl font-semibold mb-4">Past Reservations</h2>
            {pastReservations.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pastReservations.map((reservation) => (
                  <Card key={reservation.id} className="opacity-70">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                          {reservation.spotName}
                          <Badge variant="secondary">Completed</Badge>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 pt-1">
                        <MapPin className="w-4 h-4" /> {reservation.spotAddress}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{format(reservation.startTime, 'MMM d, yyyy')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>
                          {format(reservation.startTime, 'p')} - {format(reservation.endTime, 'p')}
                        </span>
                      </div>
                       <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        <span>Paid: ${reservation.cost.toFixed(2)}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
               <p className="text-muted-foreground">You have no past reservations.</p>
            )}
          </div>
        </main>
      </div>
    </AppShell>
  );
}
