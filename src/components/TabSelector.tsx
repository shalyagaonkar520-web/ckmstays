import React, { useState, useEffect } from 'react';
import { Location, VehicleType, RideBooking, User, Coupon, Driver } from '../types';
import { Car, Bike, Info, CreditCard, Ticket, ShieldCheck, CheckCircle2, ChevronRight, MapPin, Building, Gift, ArrowRightLeft } from 'lucide-react';
import TicketReceiptModal from './TicketReceiptModal';

interface TabSelectorProps {
  user: User | null;
  pickup: Location | null;
  destination: Location | null;
  onSetPickup: (loc: Location) => void;
  onSetDestination: (loc: Location) => void;
  onRequestRide: (params: {
    vehicleType: 'TAXI' | 'AUTO' | 'BIKE';
    fare: number;
    distance: number;
    duration: number;
    couponCode?: string;
    discount?: number;
  }) => Promise<void>;
  activeBooking: RideBooking | null;
  onOpenAuth: () => void;
  onOpenWallet: () => void;
  onBookingSuccess: () => void;
}

const mapLocations: Location[] = [
  { name: "Mumbai Chhatrapati Airport T2", lat: 19.0896, lng: 72.8656 },
  { name: "Marine Drive Promenade", lat: 18.9433, lng: 72.8235 },
  { name: "Colaba Causeway & Gateway of India", lat: 18.9220, lng: 72.8347 },
  { name: "Bandra Kurla Complex (BKC)", lat: 19.0607, lng: 72.8596 },
  { name: "Juhu Beach Hotel Strip", lat: 19.1025, lng: 72.8267 },
  { name: "Andheri Metro Hub", lat: 19.1197, lng: 72.8468 },
  { name: "Powai Luxury Lake Residences", lat: 19.1176, lng: 72.9060 }
];

export default function TabSelector({
  user,
  pickup,
  destination,
  onSetPickup,
  onSetDestination,
  onRequestRide,
  activeBooking,
  onOpenAuth,
  onOpenWallet,
  onBookingSuccess
}: TabSelectorProps) {
  const [activeTab, setActiveTab] = useState<'RIDE' | 'HOTEL' | 'TOUR'>('RIDE');
  const [selectedVehicle, setSelectedVehicle] = useState<'TAXI' | 'AUTO' | 'BIKE'>('TAXI');

  // Ride Pricing estimation states
  const [distance, setDistance] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [rawFare, setRawFare] = useState<number>(0);
  const [pendingCalculation, setPendingCalculation] = useState<boolean>(false);

  // Coupons state
  const [couponCode, setCouponCode] = useState<string>('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState<string>('');
  const [couponStatus, setCouponStatus] = useState<string>('');

  // Hotels State
  const [hotelBookingSuccess, setHotelBookingSuccess] = useState<string>('');
  const [selectedHotelIndex, setSelectedHotelIndex] = useState<number | null>(null);
  const [hotelForm, setHotelForm] = useState({
    checkIn: '2026-06-15',
    checkOut: '2026-06-18',
    guests: 2,
    rooms: 1
  });

  // Tours State
  const [tourBookingSuccess, setTourBookingSuccess] = useState<string>('');
  const [selectedTourIndex, setSelectedTourIndex] = useState<number | null>(null);
  const [tourDate, setTourDate] = useState('2026-07-20');
  const [tourPeople, setTourPeople] = useState(2);

  const [activeTicket, setActiveTicket] = useState<{
    type: 'HOTEL' | 'TOUR';
    details: {
      title: string;
      location: string;
      dateStart: string;
      dateEnd?: string;
      guests: number;
      fare: number;
      rooms?: number;
    }
  } | null>(null);

  const hotelList = [
    { name: "Extreme Blue Vista Resort", location: "Goa Sunset Strip", price: 2500, stars: 5, image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400&auto=format&fit=crop&q=80" },
    { name: "Marine Horizon Suites", location: "Marine Drive, Mumbai", price: 4500, stars: 5, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&auto=format&fit=crop&q=80" },
    { name: "Powai Luxury Lake Manor", location: "Powai Lake, Mumbai", price: 3200, stars: 4, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&auto=format&fit=crop&q=80" }
  ];

  const tourList = [
    { title: "Serene Kerala Alleppey Retreat", days: "4 Days, 3 Nights", price: 14999, image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=400&auto=format&fit=crop&q=80" },
    { title: "Manali Snowy Solang Jeep expedition", days: "6 Days, 5 Nights", price: 18500, image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&auto=format&fit=crop&q=80" },
    { title: "Royal Golden Triangle Tour", days: "5 Days, 4 Nights", price: 11200, image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&auto=format&fit=crop&q=80" }
  ];

  // Recalculate trip fare automatically when parameters morph
  useEffect(() => {
    if (!pickup || !destination) return;
    setPendingCalculation(true);
    
    fetch('/api/rides/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pickup, destination, vehicleType: selectedVehicle })
    })
      .then(res => res.json())
      .then(data => {
        setDistance(data.distance);
        setDuration(data.duration);
        setRawFare(data.fare);
        setPendingCalculation(false);
        // Reset coupon when trip fare changes
        setAppliedCoupon(null);
        setCouponError('');
        setCouponStatus('');
      })
      .catch(() => setPendingCalculation(false));
  }, [pickup?.name, destination?.name, selectedVehicle]);

  const handleApplyCoupon = async () => {
    if (!couponCode) return;
    setCouponError('');
    setCouponStatus('');

    try {
      const response = await fetch('/api/coupons/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, amount: rawFare })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setAppliedCoupon({ code: data.code, discount: data.discount });
        setCouponStatus(`Successfully applied! Discount of ₹${data.discount} applied.`);
      } else {
        setCouponError(data.error || 'Failed to apply coupon.');
      }
    } catch {
      setCouponError('Network error checking coupon.');
    }
  };

  const handleBookRide = async () => {
    if (!user) {
      onOpenAuth();
      return;
    }
    const finalFare = rawFare - (appliedCoupon?.discount || 0);
    if (user.balance < finalFare) {
      alert("Insufficient Wallet Balance! Open your upper profile card to add more simulated credits.");
      onOpenWallet();
      return;
    }

    try {
      await onRequestRide({
        vehicleType: selectedVehicle,
        fare: rawFare,
        distance,
        duration,
        couponCode: appliedCoupon?.code,
        discount: appliedCoupon?.discount
      });
      onBookingSuccess();
    } catch (err: any) {
      alert(err.message || "Booking failed.");
    }
  };

  const handleBookHotel = async (hotelName: string, pricePerNight: number, idx: number) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    const finalHotelFare = pricePerNight * hotelForm.rooms * 3; // hardcoded 3 nights
    if (user.balance < finalHotelFare) {
      alert("Insufficient Wallet Balance! Topup is required.");
      onOpenWallet();
      return;
    }

    setSelectedHotelIndex(idx);
    try {
      const response = await fetch('/api/hotels/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          hotelName,
          checkIn: hotelForm.checkIn,
          checkOut: hotelForm.checkOut,
          guests: hotelForm.guests,
          rooms: hotelForm.rooms,
          fare: finalHotelFare
        })
      });
      const data = await response.json();
      if (response.ok) {
        onBookingSuccess();
        setHotelBookingSuccess(`Successfully booked ${hotelName}! ₹${finalHotelFare} deducted from Extreme Wallet.`);
        setTimeout(() => setHotelBookingSuccess(''), 6000);
        setActiveTicket({
          type: 'HOTEL',
          details: {
            title: hotelName,
            location: hotelList[idx].location,
            dateStart: hotelForm.checkIn,
            dateEnd: hotelForm.checkOut,
            guests: hotelForm.guests,
            fare: finalHotelFare,
            rooms: hotelForm.rooms
          }
        });
      } else {
        alert(data.error || "Hotel booking failed.");
      }
    } catch {
      alert("Hotel connection error.");
    } finally {
      setSelectedHotelIndex(null);
    }
  };

  const handleBookTour = async (packageName: string, costPerHead: number, idx: number) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    const finalTourFare = costPerHead * tourPeople;
    if (user.balance < finalTourFare) {
      alert("Insufficient Wallet Balance! Topup is required.");
      onOpenWallet();
      return;
    }

    setSelectedTourIndex(idx);
    try {
      const response = await fetch('/api/tours/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          packageName,
          location: "India Premium Itinerary",
          travelDate: tourDate,
          duration: "Pre-arranged schedule",
          people: tourPeople,
          fare: finalTourFare
        })
      });
      const data = await response.json();
      if (response.ok) {
        onBookingSuccess();
        setTourBookingSuccess(`Trip to ${packageName} booked successfully for ${tourPeople} people!`);
        setTimeout(() => setTourBookingSuccess(''), 6000);
        setActiveTicket({
          type: 'TOUR',
          details: {
            title: packageName,
            location: packageName.includes("Kerala") ? "Alleppey, Kerala" : packageName.includes("Manali") ? "Solang Valley, HP" : "Royal Circuit, India",
            dateStart: tourDate,
            guests: tourPeople,
            fare: finalTourFare
          }
        });
      } else {
        alert(data.error || "Tour booking failed.");
      }
    } catch {
      alert("Tour reservation failed.");
    } finally {
      setSelectedTourIndex(null);
    }
  };

  const swapLocations = () => {
    if (pickup && destination) {
      const temp = { ...pickup };
      onSetPickup(destination);
      onSetDestination(temp);
    }
  };

  return (
    <div id="booking-interface" className="bg-slate-900 border border-blue-900/40 rounded-2xl shadow-2xl p-4 sm:p-6 w-full text-white">
      
      {/* Tab Selectors */}
      <div className="flex border-b border-slate-800 pb-3 mb-5 gap-1.5 overflow-x-auto">
        <button
          onClick={() => setActiveTab('RIDE')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all uppercase cursor-pointer whitespace-nowrap ${
            activeTab === 'RIDE' ? 'bg-blue-600 text-white shadow shadow-blue-500/10' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Car className="w-4 h-4 text-blue-400" />
          <span>Ride Hailing</span>
        </button>

        <button
          onClick={() => setActiveTab('HOTEL')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all uppercase cursor-pointer whitespace-nowrap ${
            activeTab === 'HOTEL' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Building className="w-4 h-4 text-cyan-400" />
          <span>Resorts & Hotels</span>
        </button>

        <button
          onClick={() => setActiveTab('TOUR')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all uppercase cursor-pointer whitespace-nowrap ${
            activeTab === 'TOUR' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Gift className="w-4 h-4 text-indigo-400" />
          <span>Tour Packages</span>
        </button>
      </div>

      {/* RIDE BOOKING TAB */}
      {activeTab === 'RIDE' && (
        <div className="space-y-4">
          
          {/* Quick inputs for Pickup & destination on preset nodes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
            <div>
              <label className="font-mono text-xxxxs text-slate-400 tracking-wider uppercase block mb-1">PickUp Station</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 w-4.5 h-4.5 text-red-500" />
                <select
                  value={pickup?.name || ''}
                  onChange={(e) => {
                    const loc = mapLocations.find(l => l.name === e.target.value);
                    if (loc) onSetPickup(loc);
                  }}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl pl-9 pr-3 py-2 text-xs font-sans focus:outline-none focus:border-blue-500"
                >
                  <option value="" disabled>-- Choose Pickup Point --</option>
                  {mapLocations.map((loc, idx) => (
                    <option key={`p-loc-${idx}`} value={loc.name}>{loc.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Micro Swap Button */}
            <div className="hidden md:block absolute left-1/2 top-[1.35rem] -translate-x-1/2 z-20">
              <button
                onClick={swapLocations}
                type="button"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-blue-500 p-1.5 rounded-full shadow text-blue-400 transition-colors cursor-pointer"
                title="Swap stations"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <label className="font-mono text-xxxxs text-slate-400 tracking-wider uppercase block mb-1">Target Destination</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 w-4.5 h-4.5 text-cyan-400" />
                <select
                  value={destination?.name || ''}
                  onChange={(e) => {
                    const loc = mapLocations.find(l => l.name === e.target.value);
                    if (loc) onSetDestination(loc);
                  }}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl pl-9 pr-3 py-2 text-xs font-sans focus:outline-none focus:border-blue-500"
                >
                  <option value="" disabled>-- Choose Destination Point --</option>
                  {mapLocations.map((loc, idx) => (
                    <option key={`d-loc-${idx}`} value={loc.name} disabled={pickup && pickup.name === loc.name}>{loc.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-800/60 my-2"></div>

          {/* Vehicle Segment Options */}
          <div>
            <span className="font-mono text-xxxxs text-slate-400 tracking-wider uppercase block mb-1.5">Dispatch Segment</span>
            <div className="grid grid-cols-3 gap-3">
              {[
                { type: 'TAXI', label: 'Cab Sedan', icon: <Car className="w-4 h-4 text-blue-400" />, desc: 'Comfortable air conditioned Hyundai' },
                { type: 'AUTO', label: 'Local Auto', icon: <Car className="w-4 h-4 text-yellow-500" />, desc: 'Bajaj RE street rickshaw' },
                { type: 'BIKE', label: 'Moto Rental', icon: <Bike className="w-4 h-4 text-green-500" />, desc: 'Royal Enfield Classic 350' }
              ].map((vehicle) => (
                <button
                  key={vehicle.type}
                  onClick={() => setSelectedVehicle(vehicle.type as any)}
                  className={`p-2.5 rounded-xl border text-left transition-all relative cursor-pointer ${
                    selectedVehicle === vehicle.type 
                      ? 'bg-blue-950/70 border-blue-500/80 shadow' 
                      : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    {vehicle.icon}
                    <span className="text-xxs font-bold block">{vehicle.label}</span>
                  </div>
                  <span className="text-xxxxs text-gray-400 font-light block leading-3">{vehicle.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Estimates Display Panel */}
          {pickup && destination ? (
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs mb-3">
                <div className="space-y-1">
                  <span className="font-mono text-xxxxs text-slate-500 block">DISTANCE APPROX</span>
                  <span className="font-mono text-xs font-semibold">{distance} Kilometers</span>
                </div>
                <div className="space-y-1 text-center">
                  <span className="font-mono text-xxxxs text-slate-500 block">EST DATE ARRIVAL</span>
                  <span className="font-mono text-xs font-semibold">~ {duration} Mins</span>
                </div>
                <div className="space-y-1 text-right">
                  <span className="font-mono text-xxxxs text-slate-500 block">TOTAL FARE</span>
                  <span className="font-sans text-sm font-extrabold text-blue-400">₹{rawFare}</span>
                </div>
              </div>

              {/* Promo code area */}
              <div className="flex gap-2 border-t border-slate-900/80 pt-3">
                <input
                  type="text"
                  placeholder="Promo Code (e.g. XTREME50)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-xxs font-mono rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500 flex-1 uppercase"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="bg-slate-800 hover:bg-slate-700 hover:text-white px-3 py-1.5 rounded-lg text-xxs font-semibold transition-colors cursor-pointer"
                >
                  Verify
                </button>
              </div>

              {couponError && <p className="text-xxs text-red-400 font-mono mt-1.5">{couponError}</p>}
              {couponStatus && <p className="text-xxs text-green-400 font-mono mt-1.5">{couponStatus}</p>}

              {/* Payment details summary */}
              <div className="mt-3 pt-3 border-t border-slate-900 flex items-center justify-between">
                <div>
                  <span className="text-xxxs text-gray-500 block">PAYABLE FARE</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold font-mono">₹{rawFare - (appliedCoupon?.discount || 0)}</span>
                    {appliedCoupon && <span className="text-xxxs text-green-400 stroke-none font-mono">(-₹{appliedCoupon.discount})</span>}
                  </div>
                </div>

                {activeBooking ? (
                  <div className="flex items-center gap-1 bg-green-950/80 border border-green-500/30 px-3 py-1.5 rounded-lg">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                    <span className="text-xxs font-semibold text-green-300">Ride is Active!</span>
                  </div>
                ) : (
                  <button
                    onClick={handleBookRide}
                    className="bg-blue-600 hover:bg-blue-500 text-white text-xxs font-extrabold px-5 py-2 rounded-lg transition-all shadow-md shadow-blue-600/20 flex items-center gap-1 cursor-pointer"
                  >
                    <span>CONFIRM BOOKING</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-slate-950 rounded-xl p-5 border border-slate-800/80 text-center text-gray-500 space-y-2">
              <Info className="w-7 h-7 mx-auto text-blue-900/50" />
              <p className="text-xxs font-sans max-w-xs mx-auto">Select Pickup & Destination above or tap interactive nodes on the dispatch map to activate fare parameters instantly.</p>
            </div>
          )}
        </div>
      )}

      {/* RESORT & HOTELS TAB */}
      {activeTab === 'HOTEL' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 text-xxs">
            <div>
              <label className="block text-slate-400 mb-1">Check In</label>
              <input
                type="date"
                value={hotelForm.checkIn}
                onChange={(e) => setHotelForm({ ...hotelForm, checkIn: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Check Out</label>
              <input
                type="date"
                value={hotelForm.checkOut}
                onChange={(e) => setHotelForm({ ...hotelForm, checkOut: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Guests</label>
              <input
                type="number"
                min={1}
                max={10}
                value={hotelForm.guests}
                onChange={(e) => setHotelForm({ ...hotelForm, guests: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Rooms Needed</label>
              <input
                type="number"
                min={1}
                max={5}
                value={hotelForm.rooms}
                onChange={(e) => setHotelForm({ ...hotelForm, rooms: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white"
              />
            </div>
          </div>

          <h3 className="text-xxs font-bold uppercase tracking-wider text-cyan-400 pt-2 border-t border-slate-800 mt-2">Recommended Resort Packages (3 Nights)</h3>
          
          {hotelBookingSuccess && (
            <div className="p-2.5 bg-cyan-950 border border-cyan-500/20 text-cyan-200 text-xxs rounded-lg font-mono">
              {hotelBookingSuccess}
            </div>
          )}

          <div className="space-y-3">
            {hotelList.map((hotel, idx) => (
              <div key={`hotel-${idx}`} className="flex items-center gap-3 bg-slate-950 p-2 rounded-xl border border-slate-800 hover:border-cyan-500/35 transition-colors">
                <img src={hotel.image} className="w-16 h-14 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xxs font-bold text-white truncate">{hotel.name}</h4>
                  <p className="text-xxxxs text-gray-400 flex items-center gap-0.5 mt-0.5">
                    <MapPin className="w-3 h-3 text-red-500" />
                    <span>{hotel.location}</span>
                  </p>
                  <p className="text-xxxxs text-blue-300 font-mono mt-1">₹{hotel.price.toLocaleString()}/night</p>
                </div>
                <div>
                  <button
                    onClick={() => handleBookHotel(hotel.name, hotel.price, idx)}
                    disabled={selectedHotelIndex === idx}
                    className="bg-cyan-600 hover:bg-cyan-500 text-white text-xxxxs font-bold px-2.5 py-1.5 rounded cursor-pointer transition-colors"
                  >
                    {selectedHotelIndex === idx ? 'Booking...' : 'Book Resort'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TOUR PACKAGES BOOKING TAB */}
      {activeTab === 'TOUR' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 text-xxs">
            <div>
              <label className="block text-slate-400 mb-1">Travel Date</label>
              <input
                type="date"
                value={tourDate}
                onChange={(e) => setTourDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Total People</label>
              <input
                type="number"
                min={1}
                max={20}
                value={tourPeople}
                onChange={(e) => setTourPeople(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white"
              />
            </div>
          </div>

          <h3 className="text-xxs font-bold uppercase tracking-wider text-indigo-400 pt-2 border-t border-slate-800 mt-2">Active Indian Journeys</h3>

          {tourBookingSuccess && (
            <div className="p-2.5 bg-indigo-950 border border-indigo-500/20 text-indigo-200 text-xxs rounded-lg font-mono">
              {tourBookingSuccess}
            </div>
          )}

          <div className="space-y-3">
            {tourList.map((tour, idx) => (
              <div key={`tour-${idx}`} className="flex items-center gap-3 bg-slate-950 p-2 rounded-xl border border-slate-800 hover:border-indigo-500/35 transition-colors">
                <img src={tour.image} className="w-16 h-14 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xxs font-bold text-white truncate">{tour.title}</h4>
                  <p className="text-xxxxs text-gray-400 mt-0.5">{tour.days}</p>
                  <p className="text-xxxxs text-cyan-300 font-mono mt-1">₹{tour.price.toLocaleString()}/person</p>
                </div>
                <div>
                  <button
                    onClick={() => handleBookTour(tour.title, tour.price, idx)}
                    disabled={selectedTourIndex === idx}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xxxxs font-bold px-2.5 py-1.5 rounded cursor-pointer transition-colors"
                  >
                    {selectedTourIndex === idx ? 'Booking...' : 'Book Tour'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Luxury digital travel ticket overlay success */}
      <TicketReceiptModal
        isOpen={activeTicket !== null}
        onClose={() => setActiveTicket(null)}
        bookingType={activeTicket?.type || 'HOTEL'}
        details={activeTicket?.details || null}
      />

    </div>
  );
}
