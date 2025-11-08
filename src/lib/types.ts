export type ParkingSpot = {
  id: string;
  name: string;
  position: { lat: number; lng: number };
  address: string;
  price: number;
  isAvailable: boolean;
  timeLimit?: string;
  regulations: string;
};

export type Reservation = {
  id: string;
  spotId: string;
  spotName: string;
  spotAddress: string;
  startTime: Date;
  endTime: Date;
  cost: number;
};

export type Reminder = {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'warning' | 'error';
};
