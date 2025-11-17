export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  isAuthenticated: boolean;
}

export interface Vehicle {
  id: string;
  name: string;
  pricePerDay: number;
  image: string;
  type: 'car' | 'bike';
  category: string;
  fuelType: string;
  transmission: string;
  seats?: number;
  rating: number;
  reviews: number;
  features: string[];
  available: boolean;
  location: string;
}

export interface BookingDetails {
  location: string;
  date: string;
  time: string;
  returnDate: string;
  returnTime: string;
}

export interface Booking {
  id: string;
  vehicleId: string;
  userId: string;
  bookingDetails: BookingDetails;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface PaymentDetails {
  method: 'card' | 'upi' | 'netbanking' | 'wallet';
  amount: number;
  currency: 'INR';
}