import type { ParkingSpot, Reservation, Reminder } from './types';
import { addHours, addMinutes, subDays } from 'date-fns';

export const mockParkingSpots: ParkingSpot[] = [
  {
    id: 'ps-1',
    name: 'Union Square Lot',
    position: { lat: 37.787994, lng: -122.407437 },
    address: '333 Post St, San Francisco, CA 94108',
    price: 5.5,
    isAvailable: true,
    timeLimit: '2 hours',
    regulations: 'No parking 4 AM to 6 AM on Tuesdays for street cleaning. Metered parking 9 AM to 6 PM Mon-Sat. Free on Sundays.',
  },
  {
    id: 'ps-2',
    name: 'Sutter-Stockton Garage',
    position: { lat: 37.789635, lng: -122.406982 },
    address: '444 Stockton St, San Francisco, CA 94108',
    price: 4.0,
    isAvailable: false,
    regulations: 'Open 24/7. Rates vary by time of day. Maximum height 6\'6". No overnight parking for oversized vehicles.',
  },
  {
    id: 'ps-3',
    name: 'Street Parking on Powell',
    position: { lat: 37.7852, lng: -122.408 },
    address: 'Near 500 Powell St, San Francisco, CA 94102',
    price: 3.25,
    isAvailable: true,
    timeLimit: '1 hour',
    regulations: 'Residential Permit Area C. 1-hour limit for non-permit holders. No parking during commute hours 7 AM - 9 AM and 4 PM - 6 PM on weekdays.',
  },
  {
    id: 'ps-4',
    name: 'Embarcadero Center Lot',
    position: { lat: 37.795, lng: -122.396 },
    address: '200 Embarcadero Center, San Francisco, CA 94111',
    price: 6.0,
    isAvailable: true,
    regulations: 'Validations available from Embarcadero Center shops. Closes at midnight. No entry after 11 PM.',
  },
  {
    id: 'ps-5',
    name: 'North Beach Garage',
    position: { lat: 37.800, lng: -122.410 },
    address: '735 Vallejo St, San Francisco, CA 94133',
    price: 4.5,
    isAvailable: true,
    timeLimit: '4 hours',
    regulations: 'Special event rates may apply during weekends. Cash and credit card accepted. Monthly passes available.',
  },
];

const now = new Date();

export const mockReservations: Reservation[] = [
  {
    id: 'res-1',
    spotId: 'ps-1',
    spotName: 'Union Square Lot',
    spotAddress: '333 Post St, San Francisco, CA 94108',
    startTime: addHours(now, 2),
    endTime: addHours(now, 4),
    cost: 11.0,
  },
  {
    id: 'res-2',
    spotId: 'ps-4',
    spotName: 'Embarcadero Center Lot',
    spotAddress: '200 Embarcadero Center, San Francisco, CA 94111',
    startTime: subDays(now, 1),
    endTime: addMinutes(subDays(now, 1), 90),
    cost: 9.0,
  },
    {
    id: 'res-3',
    spotId: 'ps-5',
    spotName: 'North Beach Garage',
    spotAddress: '735 Vallejo St, San Francisco, CA 94133',
    startTime: subDays(now, 3),
    endTime: addHours(subDays(now, 3), 3),
    cost: 13.5,
  },
];

export const mockReminders: Reminder[] = [
    {
        id: 'rem-1',
        title: 'Parking Ends Soon',
        message: 'Your parking at Union Square Lot ends in 15 minutes. Extend your session or move your vehicle to avoid a ticket.',
        time: 'In 10 minutes',
        type: 'warning',
    },
    {
        id: 'rem-2',
        title: 'Street Cleaning Alert',
        message: 'Remember to move your car from Powell St. Street cleaning starts at 4 AM tomorrow.',
        time: 'Tomorrow at 4:00 AM',
        type: 'info',
    },
    {
        id: 'rem-3',
        title: 'Reservation Starting',
        message: 'Your reservation at Union Square Lot starts in 30 minutes.',
        time: 'In 25 minutes',
        type: 'info',
    }
];
