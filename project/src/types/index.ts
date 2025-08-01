export interface Destination {
  id: string;
  name: string;
  location: string;
  image: string;
  ecoRating: number;
  price: number;
  description: string;
  attractions: string[];
  ecoFeatures: string[];
}

export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  price: number;
  ecoScore: number;
  transportation: string;
  accommodation: string;
  activities: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  savedTrips: string[];
  bookings: string[];
  ecoPoints: number;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}