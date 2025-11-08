'use client';

import AppShell from '@/components/app-shell';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { mockReminders } from '@/lib/data';
import { BellRing, TriangleAlert, Info } from 'lucide-react';

export default function RemindersPage() {

  const getIcon = (type: 'info' | 'warning' | 'error') => {
    switch (type) {
      case 'warning':
        return <TriangleAlert className="h-4 w-4" />;
      case 'info':
        return <Info className="h-4 w-4" />;
      case 'error':
        return <TriangleAlert className="h-4 w-4" />; // Or another icon for error
      default:
        return <BellRing className="h-4 w-4" />;
    }
  };

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        <header className="flex-shrink-0 border-b">
          <div className="p-4">
            <h1 className="text-2xl font-bold tracking-tight">Parking Reminders</h1>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6">
           {mockReminders.length > 0 ? (
            <div className="space-y-4">
                {mockReminders.map((reminder) => (
                    <Alert key={reminder.id} variant={reminder.type === 'error' ? 'destructive' : 'default'} className="shadow-md">
                        {getIcon(reminder.type)}
                        <AlertTitle className="flex justify-between items-center">
                            {reminder.title}
                            <span className="text-xs font-normal text-muted-foreground">{reminder.time}</span>
                        </AlertTitle>
                        <AlertDescription>
                            {reminder.message}
                        </AlertDescription>
                    </Alert>
                ))}
            </div>
           ) : (
            <div className="flex items-center justify-center h-full">
                <div className="text-center">
                    <BellRing className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">No Reminders</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        You're all clear! Any upcoming parking reminders will appear here.
                    </p>
                </div>
            </div>
           )}
        </main>
      </div>
    </AppShell>
  );
}
