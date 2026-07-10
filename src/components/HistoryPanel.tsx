import React, { useState, useEffect } from 'react';
import { User, RideBooking, HotelBooking, TourBooking } from '../types';
import { Clock, Star, MapPin, Receipt, CheckCircle2, ThumbsUp, MessageSquare, AlertCircle } from 'lucide-react';

interface HistoryPanelProps {
  user: User | null;
  onRefreshTrigger: number;
}

export default function HistoryPanel({ user, onRefreshTrigger }: HistoryPanelProps) {
  const [activeTab, setActiveTab] = useState<'RIDES' | 'HOTELS' | 'TOURS'>('RIDES');
  const [rides, setRides] = useState<RideBooking[]>([]);
  const [hotels, setHotels] = useState<HotelBooking[]>([]);
  const [tours, setTours] = useState<TourBooking[]>([]);
  const [loading, setLoading] = useState(false);

  // Review states
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [reviewType, setReviewType] = useState<'RIDE' | 'HOTEL' | 'TOUR'>('RIDE');
  const [ratingInput, setRatingInput] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  const fetchHistory = () => {
    if (!user) return;
    setLoading(true);
    fetch(`/api/history/${user.id}`)
      .then(res => res.json())
      .then(data => {
        // Sort histories newest first
        setRides(data.rides ? [...data.rides].reverse() : []);
        setHotels(data.hotels ? [...data.hotels].reverse() : []);
        setTours(data.tours ? [...data.tours].reverse() : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchHistory();
  }, [user?.id, onRefreshTrigger]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBookingId) return;

    try {
      const res = await fetch('/api/bookings/rate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          bookingId: selectedBookingId,
          bookingType: reviewType,
          rating: ratingInput,
          review: reviewText
        })
      });

      if (res.ok) {
        setReviewSuccess("Thank you for rating your Extreme Travel experience! Your review is saved.");
        setReviewText("");
        setSelectedBookingId(null);
        fetchHistory();
        setTimeout(() => setReviewSuccess(""), 4000);
      }
    } catch {
      alert("Failed to submit feedback.");
    }
  };

  if (!user) {
    return (
      <div className="bg-slate-900 border border-blue-900/45 rounded-2xl p-8 text-center text-white">
        <AlertCircle className="w-10 h-10 mx-auto text-blue-500 mb-2 animate-bounce" />
        <h3 className="font-sans font-extrabold text-base mb-1">Booking History Restricted</h3>
        <p className="font-sans text-xxs text-gray-400 max-w-xs mx-auto">Please tap 'Simulate Login' inside the header to trace coordinates, book premium rides, and look up histories.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-blue-900/30 rounded-2xl p-5 shadow-xl text-white">
      
      {/* Sub tabs switcher */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
        <div className="flex gap-2">
          {['RIDES', 'HOTELS', 'TOURS'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-3 py-1.5 rounded-lg text-xxs font-semibold transition-all uppercase cursor-pointer ${
                activeTab === tab ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <button
          onClick={fetchHistory}
          className="font-mono text-xxxxs text-cyan-400 hover:text-white transition-colors uppercase cursor-pointer"
        >
          [RELOAD RETROSPECTIVE]
        </button>
      </div>

      {reviewSuccess && (
        <div className="p-2.5 mb-4 bg-green-950/80 border border-green-500/20 text-green-300 rounded-lg text-xxs font-mono flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-green-400" />
          <span>{reviewSuccess}</span>
        </div>
      )}

      {/* RATING FORM DIALOG IF SELECTED */}
      {selectedBookingId && (
        <form onSubmit={handleSubmitReview} className="p-4 bg-slate-950 border border-blue-950 rounded-xl mb-4 space-y-3">
          <h4 className="text-xxs font-bold uppercase tracking-wider text-yellow-500 flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
            <span>Submit Travel Assessment: {selectedBookingId}</span>
          </h4>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xxxxs text-slate-400 tracking-wider uppercase block mb-1">Select Rating Star</label>
              <select
                value={ratingInput}
                onChange={(e) => setRatingInput(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 text-xs text-white p-1.5 rounded-lg font-mono focus:outline-none"
              >
                {[5, 4, 3, 2, 1].map((star) => (
                  <option key={`st-${star}`} value={star}>{star} Stars</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xxxxs text-slate-400 tracking-wider uppercase block mb-1">Review Statement</label>
              <input
                type="text"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Driver behaviour or room service comments..."
                className="w-full bg-slate-900 border border-slate-800 text-xxs text-white p-1.5 rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setSelectedBookingId(null)}
              className="text-xxxxs font-mono text-gray-500 hover:text-white cursor-pointer uppercase"
            >
              [ABORT]
            </button>
            <button
              type="submit"
              className="bg-yellow-600 hover:bg-yellow-500 text-white text-xxxxs font-extrabold px-3 py-1.5 rounded uppercase cursor-pointer"
            >
              Submit Rating
            </button>
          </div>
        </form>
      )}

      {/* RIDE BOOKINGS LOGS */}
      {activeTab === 'RIDES' && (
        <div className="space-y-3">
          {rides.length === 0 ? (
            <div className="p-6 text-center text-gray-500 text-xxs font-mono">[0 RIDE DISPATCH LOGS RECORDED]</div>
          ) : (
            rides.map((ride) => (
              <div key={ride.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xxxxs font-bold text-gray-400 bg-slate-900 px-1 py-0.5 rounded uppercase">
                      ID: {ride.id}
                    </span>
                    <span className="font-sans text-xxxxs text-slate-350">{new Date(ride.createdAt).toLocaleString()}</span>
                  </div>
                  
                  <span className={`font-mono text-xxxxs tracking-wider px-1.5 py-0.5 rounded font-bold ${
                    ride.status === 'COMPLETED' ? 'bg-green-950/70 text-green-400' :
                    ride.status === 'CANCELLED' ? 'bg-red-950/70 text-red-400' :
                    'bg-blue-950/70 text-blue-400'
                  }`}>
                    {ride.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xxs text-gray-300 font-sans font-light">
                  <div className="flex items-start gap-1 pb-1 border-b border-slate-900/50">
                    <MapPin className="w-3.5 h-3.5 text-red-500 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-slate-500 block text-xxxxs uppercase tracking-wider leading-none mb-0.5">Pickup</span>
                      <span className="truncate block max-w-[200px] font-medium text-slate-200">{ride.pickup.name}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-1 pb-1 border-b border-slate-900/50">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-slate-500 block text-xxxxs uppercase tracking-wider leading-none mb-0.5">Destination</span>
                      <span className="truncate block max-w-[200px] font-medium text-slate-200">{ride.destination.name}</span>
                    </div>
                  </div>
                </div>

                {/* Driver information block */}
                {ride.driver && (
                  <div className="flex items-center justify-between border-t border-slate-900 pt-2 text-xxs">
                    <div className="flex items-center gap-2">
                      <img src={ride.driver.avatar} className="w-6 h-6 rounded-full object-cover border border-blue-500/20" />
                      <div>
                        <span className="font-medium block text-slate-200">{ride.driver.name}</span>
                        <span className="font-mono text-xxxxs text-blue-400 block leading-none mt-0.5">{ride.driver.vehicleName} • MH EX</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-xxxxs text-gray-500 block">OTP SECURE</span>
                      <span className="font-mono text-xxxs text-yellow-500 tracking-wider font-bold">
                        {ride.status === 'COMPLETED' ? 'VALIDATED' : ride.otp}
                      </span>
                    </div>
                  </div>
                )}

                {/* Fare & Review toggle */}
                <div className="flex items-center justify-between border-t border-slate-900 pt-2">
                  <div className="flex items-center gap-2 text-xxxxs text-gray-500 font-mono">
                    <span>DISTANCE: {ride.distance}KM</span>
                    <span>•</span>
                    <span className="text-blue-300 font-mono">FARE PAID: ₹{ride.fare}</span>
                  </div>

                  {ride.status === 'COMPLETED' && !ride.rating && (
                    <button
                      onClick={() => {
                        setSelectedBookingId(ride.id);
                        setReviewType('RIDE');
                      }}
                      className="text-xxxxs font-mono text-yellow-500 hover:text-white transition-colors uppercase border border-yellow-800/20 hover:border-yellow-400/40 p-1 px-1.5 rounded cursor-pointer"
                    >
                      Rate Operator
                    </button>
                  )}

                  {ride.rating && (
                    <div className="flex items-center gap-1 text-xxxxs font-mono text-yellow-500">
                      <Star className="w-3 h-3 fill-yellow-500" />
                      <span>{ride.rating} STARS</span>
                    </div>
                  )}
                </div>

                {ride.review && (
                  <div className="p-1.5 px-2 bg-slate-900/60 rounded border border-slate-850 text-xxxxs text-gray-450 italic mt-1.5">
                    &rdquo;{ride.review}&rdquo;
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* HOTELS RESERVATIONS LOGS */}
      {activeTab === 'HOTELS' && (
        <div className="space-y-3">
          {hotels.length === 0 ? (
            <div className="p-6 text-center text-gray-500 text-xxs font-mono">[0 RESORT RESERVATION LOGS RECORDED]</div>
          ) : (
            hotels.map((hotel) => (
              <div key={hotel.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xxxxs font-bold text-cyan-400 bg-cyan-950 px-1 py-0.5 rounded uppercase">
                    HOTEL ID: {hotel.id}
                  </span>
                  <span className="font-mono text-xxxxs text-green-400 uppercase font-bold bg-green-950/30 px-1.5 rounded">
                    {hotel.status}
                  </span>
                </div>

                <div>
                  <h4 className="text-xxs font-bold text-white">{hotel.hotelName}</h4>
                  <p className="text-xxxxs text-gray-400">{hotel.location}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xxxxs font-mono text-slate-400 border-t border-slate-900 pt-2">
                  <div>
                    <span className="block text-gray-600">CHECK IN</span>
                    <span>{hotel.checkIn}</span>
                  </div>
                  <div>
                    <span className="block text-gray-600">CHECK OUT</span>
                    <span>{hotel.checkOut}</span>
                  </div>
                  <div>
                    <span className="block text-gray-600">ACCOMMODATIONS</span>
                    <span>{hotel.rooms} Rooms, {hotel.guests} Guests</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-gray-600">AMOUNT DEDUCTED</span>
                    <span className="text-cyan-400 font-bold">₹{hotel.fare}</span>
                  </div>
                </div>

                {hotel.status === 'BOOKED' && !hotel.rating && (
                  <button
                    onClick={() => {
                      setSelectedBookingId(hotel.id);
                      setReviewType('HOTEL');
                    }}
                    className="text-xxxxs font-mono text-blue-400 hover:text-white uppercase mt-2 block ml-auto"
                  >
                    Assess Resort
                  </button>
                )}

                {hotel.rating && (
                  <div className="flex items-center gap-1 text-xxxxs font-mono text-yellow-500 justify-end mt-2">
                    <Star className="w-3 h-3 fill-yellow-500" />
                    <span>{hotel.rating} STARS</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* TOURS ADVENTURE LOGS */}
      {activeTab === 'TOURS' && (
        <div className="space-y-3">
          {tours.length === 0 ? (
            <div className="p-6 text-center text-gray-500 text-xxs font-mono">[0 PREMIUM JOURNEY LOGS RECORDED]</div>
          ) : (
            tours.map((tour) => (
              <div key={tour.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xxxxs font-bold text-indigo-400 bg-indigo-950 px-1 py-0.5 rounded">
                    JOURNEY ID: {tour.id}
                  </span>
                  <span className="font-mono text-xxxxs text-green-400 uppercase font-bold bg-green-950/30 px-1.5 rounded">
                    {tour.status}
                  </span>
                </div>

                <div>
                  <h4 className="text-xxs font-bold text-white">{tour.packageName}</h4>
                  <p className="text-xxxxs text-gray-400">{tour.location}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xxxxs font-mono text-slate-400 border-t border-slate-900 pt-2">
                  <div>
                    <span className="block text-gray-600">TRAVEL DATE</span>
                    <span>{tour.travelDate}</span>
                  </div>
                  <div>
                    <span className="block text-gray-600">GROUP LIMIT</span>
                    <span>{tour.people} Passengers</span>
                  </div>
                  <div>
                    <span className="block text-gray-600">DURATION</span>
                    <span>Pre-scheduled itinerary</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-gray-600">AMOUNT DEDUCTED</span>
                    <span className="text-indigo-400 font-bold">₹{tour.fare}</span>
                  </div>
                </div>

                {tour.status === 'BOOKED' && !tour.rating && (
                  <button
                    onClick={() => {
                      setSelectedBookingId(tour.id);
                      setReviewType('TOUR');
                    }}
                    className="text-xxxxs font-mono text-blue-400 hover:text-white uppercase mt-2 block ml-auto"
                  >
                    Evaluate Tour
                  </button>
                )}

                {tour.rating && (
                  <div className="flex items-center gap-1 text-xxxxs font-mono text-yellow-500 justify-end mt-2">
                    <Star className="w-3 h-3 fill-yellow-500" />
                    <span>{tour.rating} STARS</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
}
