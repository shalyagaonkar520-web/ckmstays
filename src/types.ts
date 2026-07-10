export type RideStatus = 'PENDING' | 'ACCEPTED' | 'OTP_PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export type VehicleType = 'TAXI' | 'AUTO' | 'BIKE' | 'HOTEL' | 'TOUR';

export interface Location {
  name: string;
  lat: number;
  lng: number;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  rating: number;
  vehicleType: VehicleType;
  vehicleName: string;
  vehicleNumber: string;
  status: 'ONLINE' | 'OFFLINE' | 'BUSY';
  currentLat: number;
  currentLng: number;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  balance: number;
  isDriver: boolean;
  isAdmin: boolean;
}

export interface RideBooking {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  driver?: Driver;
  vehicleType: VehicleType;
  pickup: Location;
  destination: Location;
  distance: number; // in km
  duration: number; // in mins
  fare: number;
  otp: string;
  status: RideStatus;
  couponCode?: string;
  discount?: number;
  rating?: number;
  review?: string;
  createdAt: string;
}

export interface HotelBooking {
  id: string;
  userId: string;
  hotelName: string;
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  fare: number;
  status: 'BOOKED' | 'CANCELLED' | 'COMPLETED';
  rating?: number;
  review?: string;
  createdAt: string;
}

export interface TourBooking {
  id: string;
  userId: string;
  packageName: string;
  location: string;
  travelDate: string;
  duration: string;
  people: number;
  fare: number;
  status: 'BOOKED' | 'CANCELLED' | 'COMPLETED';
  rating?: number;
  review?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'driver' | 'support' | 'ai';
  text: string;
  timestamp: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  maxDiscount: number;
  minBookingValue: number;
  description: string;
}
