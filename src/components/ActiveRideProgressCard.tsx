import React, { useState, useEffect } from 'react';
import { RideBooking, Driver } from '../types';
import { Play, CheckCircle2, Star, ShieldCheck, Car, Phone, MessageSquare, Compass, ArrowRight, Zap, RefreshCw } from 'lucide-react';

interface ActiveRideProgressCardProps {
  activeBooking: RideBooking;
  onRefresh: () => void;
  onClear: () => void;
}

export default function ActiveRideProgressCard({
  activeBooking,
  onRefresh,
  onClear
}: ActiveRideProgressCardProps) {
  // Accepted Driver Approaching state variables
  const [driverEtaSeconds, setDriverEtaSeconds] = useState(15);
  const [driverArrived, setDriverArrived] = useState(false);
  const [otpInput, setOtpInput] = useState(activeBooking.otp); // Prefilled to avoid copy-paste tediousness, customizable!

  // In progress ride simulator state variables
  const [journeyProgress, setJourneyProgress] = useState(0);
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [journeyLog, setJourneyLog] = useState("Boarded. Calibrating optimal dispatch vector...");

  // Rating state variables
  const [rating, setRating] = useState<number>(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [reviewText, setReviewText] = useState("");
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [submittingRating, setSubmittingRating] = useState(false);
  const [localJourneyCompleted, setLocalJourneyCompleted] = useState(false);

  // Suggested tags
  const feedbackTags = [
    "Clean Car 🚗",
    "Polite Driver 🤝",
    "Smooth Ride 🌊",
    "Fast Dispatched ⚡",
    "Excellent Guidance 🗺️",
    "Affordable 🪙"
  ];

  // 1. Simulate Driver Approaching countdown
  useEffect(() => {
    if (activeBooking.status !== 'ACCEPTED') return;

    setDriverArrived(false);
    setDriverEtaSeconds(15);

    const interval = setInterval(() => {
      setDriverEtaSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setDriverArrived(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeBooking.id, activeBooking.status]);

  // 2. Simulate fluctuating vehicle parameters when IN_PROGRESS
  useEffect(() => {
    if (activeBooking.status !== 'IN_PROGRESS') return;

    // Reset progress on active shift
    setJourneyProgress(0);
    setCurrentSpeed(55);

    // Dynamic state loop
    const interval = setInterval(() => {
      setJourneyProgress((prev) => {
        const nextPercent = prev + 1.5;
        if (nextPercent >= 100) {
          clearInterval(interval);
          setCurrentSpeed(0);
          setJourneyLog(`Arrived gracefully at ${activeBooking.destination.name}!`);
          
          // Auto transition to completed after delay or let them trigger completing
          // We trigger completed in db automatically when it reaches 100 to show rating
          triggerArrivedStatusPatch();
          return 100;
        }

        // Speed fluctuation simulation
        setCurrentSpeed(Math.round(55 + Math.sin(nextPercent / 5) * 12 + (Math.random() * 4 - 2)));

        // Landmark scrolling logs based on percent
        if (nextPercent < 15) {
          setJourneyLog(`Exiting ${activeBooking.pickup.name} area.`);
        } else if (nextPercent >= 15 && nextPercent < 40) {
          setJourneyLog("Cruising Western Express Highway corridor. Syncing grid nodes...");
        } else if (nextPercent >= 40 && nextPercent < 70) {
          setJourneyLog("Crossed high-performance sea bridge route. Heavy traffic bypass successfully engaged.");
        } else if (nextPercent >= 70 && nextPercent < 95) {
          setJourneyLog(`Descending link ramps down to ${activeBooking.destination.name}.`);
        } else if (nextPercent >= 95) {
          setJourneyLog(`Approaching target station nodes at ${activeBooking.destination.name}.`);
        }

        return nextPercent;
      });
    }, 180);

    return () => clearInterval(interval);
  }, [activeBooking.id, activeBooking.status]);

  // Status transitions
  const triggerArrivedStatusPatch = () => {
    setLocalJourneyCompleted(true);
  };

  const handleBoardRide = async () => {
    if (otpInput.trim() !== activeBooking.otp) {
      alert(`Validation mismatch. Please input the correct secure ride lock code: ${activeBooking.otp}`);
      return;
    }

    try {
      const response = await fetch('/api/rides/status-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId: activeBooking.id, status: 'IN_PROGRESS' })
      });
      if (response.ok) {
        onRefresh();
      } else {
        alert("Activation command rejected by dispatch.");
      }
    } catch (err) {
      alert("Activation stream error.");
    }
  };

  const handleSkipJourney = async () => {
    try {
      const response = await fetch('/api/rides/status-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId: activeBooking.id, status: 'COMPLETED' })
      });
      if (response.ok) {
        onRefresh();
      }
    } catch {
      alert("Direct land failed.");
    }
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmitRating = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingRating(true);

    const mergedReview = `${selectedTags.join(", ")}${reviewText ? ` - ${reviewText}` : ""}`;

    try {
      const response = await fetch('/api/bookings/rate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId: activeBooking.id,
          bookingType: 'RIDE',
          rating,
          review: mergedReview || "Unbelievably good ride!"
        })
      });

      if (response.ok) {
        // Now also notify API of trip completion to clear active drivers online
        await fetch('/api/rides/status-update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ bookingId: activeBooking.id, status: 'COMPLETED' })
        });
        setRatingSubmitted(true);
        setTimeout(() => {
          onClear();
          onRefresh();
        }, 1200);
      } else {
        alert("Feedback upload failed.");
      }
    } catch {
      alert("Feedback query failed.");
    } finally {
      setSubmittingRating(false);
    }
  };

  // Safe checks
  const driver = activeBooking.driver || {
    name: "Ramesh Kumar Special",
    vehicleName: "Premium Hybrid Hatchback",
    vehicleNumber: "MH 02 AA 1234",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    rating: 4.9,
    phone: "+91 99999 00000"
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-blue-500/30 bg-gradient-to-tr from-slate-950 via-slate-900 to-blue-950 p-5 shadow-2xl space-y-4">
      
      {/* Dynamic Aura background gradient representing high status link */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* 1. STATE DRIVER EN ROUTE (ACCEPTED) */}
      {activeBooking.status === 'ACCEPTED' && (
        <div className="space-y-4">
          
          {/* Header segment badge tracker */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-xxxxs text-cyan-400 tracking-widest uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              ACTIVE ALLOCATION MATCHED
            </span>
            <span className="font-mono text-xxxxs text-slate-500 bg-slate-950 py-1 px-2 border border-slate-900 rounded font-bold">
              ID: {activeBooking.id}
            </span>
          </div>

          {/* Driver Visual Avatar Card */}
          <div className="flex items-center justify-between bg-slate-950/80 p-3 rounded-xl border border-blue-900/10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={driver.avatar}
                  alt={driver.name}
                  className="w-12 h-12 rounded-full border border-blue-500/40 object-cover"
                />
                <span className="absolute -bottom-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-cyan-500 text-slate-950 text-7px font-mono font-black border border-slate-950">
                  ★
                </span>
              </div>
              <div>
                <h4 className="font-sans font-extrabold text-xs text-slate-100 flex items-center gap-1.5">
                  <span>{driver.name}</span>
                  <span className="font-mono text-xxxxs text-yellow-400 bg-yellow-950 px-1 py-0.5 rounded">★ {driver.rating}</span>
                </h4>
                <p className="font-mono text-xxxxs text-slate-400 mt-0.5 uppercase tracking-wide">
                  {driver.vehicleName} • <span className="text-yellow-500 font-bold bg-yellow-950/30 px-1 rounded">{driver.vehicleNumber}</span>
                </p>
              </div>
            </div>

            {/* Quick interactive media mock utilities */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => alert(`Dialing standard driver telecom link: ${driver.phone}`)}
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-blue-400 flex items-center justify-center hover:text-white transition-colors cursor-pointer"
                title="Call phone link"
              >
                <Phone className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => alert(`Connecting localized dispatcher terminal chat for room ${activeBooking.id}`)}
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-cyan-400 flex items-center justify-center hover:text-white transition-colors cursor-pointer"
                title="Chat message"
              >
                <MessageSquare className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Dynamic real-time approach countdown status */}
          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80 text-center space-y-2">
            {!driverArrived ? (
              <div className="space-y-1">
                <span className="font-mono text-xxxxs text-slate-500 uppercase tracking-widest block">OPERATOR ETA APPROACH</span>
                <p className="font-sans font-black text-lg text-blue-400 animate-pulse">
                  Arriving in <span className="font-mono font-extrabold text-xl text-white">{driverEtaSeconds}</span> seconds...
                </p>
                <p className="text-xxxxs text-gray-500">Live vehicle coordinates updating dynamically on HUD map above.</p>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 bg-green-950 border border-green-500/20 px-2 py-0.5 rounded-full mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
                  <span className="font-mono text-xxxxs font-bold text-green-400">ARRIVED AT CLIENT LOBBY</span>
                </div>
                <h5 className="font-sans font-extrabold text-sm text-slate-100 uppercase">Your operator has arrived!</h5>
                <p className="text-xxxxs text-slate-400 font-sans">Board the vehicle and provide the secure OTP to prompt the telemetry link.</p>
              </div>
            )}
          </div>

          {/* OTP Verification / Direct Boarding panel */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
            <div className="flex items-center justify-between text-xxs">
              <span className="text-slate-400">🔒 Secure Dispatch OTP Code:</span>
              <span className="font-mono font-black text-xs text-green-400 bg-green-950 px-2 py-0.5 rounded block">{activeBooking.otp}</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                maxLength={4}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                placeholder="Secure Code PIN"
                className="bg-slate-900 border border-slate-800 text-center font-mono text-xs p-2 rounded-xl text-white w-24 focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleBoardRide}
                className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-slate-950 font-black text-xxs tracking-wider rounded-xl uppercase transition-all shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 cursor-pointer text-white"
              >
                <Play className="w-4 h-4 fill-white text-white" />
                <span>Verify OTP & Board Ride</span>
              </button>
            </div>
          </div>

        </div>
      )}

      {/* 2. STATE TRIP IN PROGRESS */}
      {activeBooking.status === 'IN_PROGRESS' && (
        <div className="space-y-4">
          
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-xxxxs text-emerald-400 tracking-widest uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              TRIP TELEMETRY ENGAGED
            </span>
            <button
              onClick={handleSkipJourney}
              className="text-xxxxs font-mono text-cyan-400 hover:text-white transition-colors cursor-pointer bg-slate-950 py-1 px-2 border border-slate-900 hover:border-blue-500/50 rounded"
              title="Fast arrival simulation"
            >
              SKIP TRANSIT ⏩
            </button>
          </div>

          {/* Grid detailing dynamic travel parameters */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-850 text-center space-y-1">
              <span className="font-mono text-xxxxs text-slate-500 uppercase block">ACTIVE CRUISING SPEEDS</span>
              <p className="font-mono font-black text-base text-cyan-400">
                {currentSpeed} <span className="text-xxxxs text-gray-400">KM/H</span>
              </p>
              <div className="h-1 w-12 bg-slate-900 mx-auto rounded overflow-hidden">
                <div className="h-full bg-cyan-400 transition-all" style={{ width: `${(currentSpeed / 80) * 100}%` }}></div>
              </div>
            </div>

            <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-850 text-center space-y-1">
              <span className="font-mono text-xxxxs text-slate-500 uppercase block">RESERVING ETA SLIDES</span>
              <p className="font-mono font-black text-base text-amber-500">
                {Math.max(1, Math.round(activeBooking.duration * (1 - journeyProgress / 100)))} <span className="text-xxxxs text-gray-400">MINS</span>
              </p>
              <p className="text-xxxxs text-gray-500 truncate">Remaining trip length</p>
            </div>
          </div>

          {/* Interactive loading progress bar */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xxxxs font-mono text-slate-400">
              <span className="truncate max-w-[120px]">{activeBooking.pickup.name.split(" ")[0]}</span>
              <span className="text-cyan-300 font-bold">{Math.round(journeyProgress)}% COMPLETED</span>
              <span className="truncate max-w-[120px] text-right">{activeBooking.destination.name.split(" ")[0]}</span>
            </div>
            
            <div className="h-2.5 w-full bg-slate-950 rounded-full border border-slate-850 overflow-hidden relative p-0.5">
              <div
                className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-400 rounded-full transition-all duration-200 shadow-md shadow-cyan-400/20"
                style={{ width: `${journeyProgress}%` }}
              />
            </div>
          </div>

          {/* Dynamic travel log feed */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 flex items-start gap-2">
            <Compass className="w-4 h-4 text-blue-400 shrink-0 mt-0.5 animate-spin-slow" />
            <div className="min-w-0">
              <span className="font-mono text-xxxxs text-slate-500 block">CURRENT DISPATCH LOG</span>
              <p className="font-sans text-xxs font-semibold text-gray-200 leading-snug">{journeyLog}</p>
            </div>
          </div>

        </div>
      )}

      {/* 3. STATE ARRIVED / COMPLETED - RATING AND FEEDBACK PANEL */}
      {(localJourneyCompleted || activeBooking.status === 'COMPLETED') && (
        <div className="space-y-4">
          
          {/* Confetti-like success marker header */}
          <div className="text-center space-y-1 py-1">
            <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400 mb-1.5 animate-scale-up">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-sans font-black text-sm text-slate-100 uppercase tracking-tight">Mission Dispatched Successfully</h4>
            <p className="font-sans text-xxs text-gray-400">You have completed your high-dispatch corridor run around Mumbai!</p>
          </div>

          {ratingSubmitted ? (
            <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-850 text-center space-y-2 animate-pulse-slow">
              <span className="text-xxxxs font-mono text-cyan-400 uppercase tracking-widest block">FEEDBACK RECORDED</span>
              <h5 className="font-sans font-bold text-xs text-white">Review submitted successfully!</h5>
              <p className="text-xxxxs text-gray-500">Crediting driver score aggregated. Syncing wallet ledgers...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmitRating} className="space-y-4">
              
              {/* Interactive Rating Stars clicker */}
              <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-850 text-center space-y-2">
                <span className="font-mono text-xxxxs text-slate-500 uppercase block tracking-wider">Rate Ramesh Kumar's dispatch run</span>
                
                <div className="flex items-center justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((starNum) => (
                    <button
                      key={starNum}
                      type="button"
                      onClick={() => setRating(starNum)}
                      className="transition-transform active:scale-90 hover:scale-110 cursor-pointer"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          starNum <= rating ? 'fill-yellow-400 text-yellow-500' : 'text-slate-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Tag Selector Grid */}
              <div className="space-y-1.5">
                <span className="font-mono text-xxxxs text-slate-500 uppercase block tracking-wider">What stood out the most?</span>
                <div className="grid grid-cols-2.5 flex flex-wrap gap-1.5">
                  {feedbackTags.map((tag) => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        className={`px-2.5 py-1 rounded-lg text-xxs transition-all cursor-pointer border ${
                          active
                            ? 'bg-blue-900/60 text-blue-300 border-blue-500/50'
                            : 'bg-slate-950 text-gray-400 border-slate-850 hover:border-slate-800'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Typed field */}
              <div>
                <textarea
                  placeholder="Tell us what you liked (or how driver can improve)..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 hover:border-slate-800 focus:border-blue-500 focus:outline-none p-2.5 text-xxs text-white rounded-xl placeholder-gray-600 min-h-[60px]"
                />
              </div>

              {/* Submit Rating Trigger */}
              <button
                type="submit"
                disabled={submittingRating}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 text-slate-950 font-black text-xs tracking-wider uppercase py-3 rounded-xl shadow-lg shadow-emerald-500/10 cursor-pointer text-white hover:from-emerald-550 active:scale-95 transition-all flex items-center justify-center gap-1.5"
              >
                <Zap className="w-4 h-4 fill-white text-white animate-pulse" />
                <span>{submittingRating ? 'Filing score...' : 'Share Dispatch Review'}</span>
              </button>

            </form>
          )}

        </div>
      )}

    </div>
  );
}
