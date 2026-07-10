import React, { useState, useEffect } from 'react';
import { User, Driver, RideBooking } from '../types';
import { ShieldAlert, Car, MapPin, KeyRound, PlayCircle, CheckCircle2, RefreshCw, Smartphone } from 'lucide-react';

interface DriverPanelProps {
  user: User | null;
  onRefreshTrigger: number;
  onBookingChange: () => void;
}

export default function DriverPanel({ user, onRefreshTrigger, onBookingChange }: DriverPanelProps) {
  const [driver, setDriver] = useState<Driver | null>(null);
  const [activeJobs, setActiveJobs] = useState<RideBooking[]>([]);
  const [otpInput, setOtpInput] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Registration forms
  const [regForm, setRegForm] = useState({
    vehicleType: 'TAXI' as any,
    vehicleName: 'Hyundai Grand i10 Prime',
    vehicleNumber: 'MH 02 CG 7777'
  });

  const fetchDriverState = () => {
    if (!user) return;
    
    // Check if user is registered/synced as driver
    fetch('/api/admin/drivers')
      .then(res => res.json())
      .then((data: Driver[]) => {
        const found = data.find(d => d.id === `drv_${user.id}`);
        if (found) setDriver(found);
      })
      .catch(() => {});

    // Fetch active dispatch rides
    fetch('/api/admin/metrics') // we need a list of active rides, we can get them from metrics or history
    fetch(`/api/history/${user.id}`)
      .then(res => res.json())
      .then(data => {
        // filter rides where they are either pending or accepted or in progress
        const activeRideJobs = (data.rides || []).filter((r: RideBooking) => 
          r.status !== 'COMPLETED' && r.status !== 'CANCELLED' && r.driver?.id === `drv_${user.id}`
        );
        setActiveJobs(activeRideJobs);
      })
      .catch(() => {});
  };

  useEffect(() => {
    fetchDriverState();
  }, [user?.id, onRefreshTrigger]);

  const handleRegisterDriver = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsRegistering(true);

    try {
      const response = await fetch('/api/auth/be-driver', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          ...regForm
        })
      });
      const data = await response.json();
      if (response.ok) {
        setDriver(data.driver);
        onBookingChange();
        fetchDriverState();
      }
    } catch {
      alert("Error entering driver guild.");
    } finally {
      setIsRegistering(false);
    }
  };

  const updateRideStatus = async (bookingId: string, status: string) => {
    try {
      const response = await fetch('/api/rides/status-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId, status })
      });
      if (response.ok) {
        onBookingChange();
        fetchDriverState();
      }
    } catch {
      alert("Status mutation error.");
    }
  };

  const handleVerifyOtp = async (booking: RideBooking) => {
    if (otpInput.trim() !== booking.otp) {
      alert(`Invalid OTP Code! The user's secure ride OTP is ${booking.otp}. Provide this same code to start.`);
      return;
    }

    setOtpInput("");
    await updateRideStatus(booking.id, 'IN_PROGRESS');
  };

  if (!user) {
    return (
      <div className="bg-slate-900 border border-blue-900/40 rounded-2xl p-6 text-center text-white">
        <ShieldAlert className="w-9 h-9 mx-auto text-yellow-500 mb-2" />
        <h4 className="font-sans font-bold text-xs mb-1">Driver Panel Restricted</h4>
        <p className="font-sans text-xxs text-gray-400 max-w-xs mx-auto">Please authorize first as 'Guest Explorer' in navbar to open driver dispatches.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-amber-900/20 rounded-2xl p-5 shadow-2xl text-white">
      
      {/* 1. Header with Driver stats */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-950/70 border border-amber-700/30 flex items-center justify-center">
            <Car className="w-4.5 h-4.5 text-amber-500" />
          </div>
          <div>
            <h3 className="font-sans font-extrabold text-xs">Operator Dispatch HUD</h3>
            <span className="font-mono text-xxxxs text-amber-400 block tracking-widest uppercase">Enfield & Cab Cradles</span>
          </div>
        </div>

        {driver && (
          <button
            onClick={fetchDriverState}
            className="font-mono text-xxxxs text-amber-400 hover:text-white transition-colors cursor-pointer"
          >
            [PULL JOBS]
          </button>
        )}
      </div>

      {/* 2. Registration if not Registered */}
      {!driver ? (
        <form onSubmit={handleRegisterDriver} className="space-y-3 p-3 bg-slate-950 border border-slate-850 rounded-xl">
          <p className="text-xxs text-gray-400 leading-normal">
            <strong>Register Operator status:</strong> Unlock active simulation tasks. Toggle between Taxi Cab, Rickshaw Rick, or Bike Courier dispatches.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xxs">
            <div>
              <label className="block text-slate-400 mb-1">Segment Type</label>
              <select
                value={regForm.vehicleType}
                onChange={(e) => setRegForm({ ...regForm, vehicleType: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-800 rounded p-1.5 text-white font-mono"
              >
                <option value="TAXI">Luxury Cab Sedan</option>
                <option value="AUTO">Rickshaw Auto</option>
                <option value="BIKE">Moto rental courier</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Vehicle model</label>
              <input
                type="text"
                value={regForm.vehicleName}
                onChange={(e) => setRegForm({ ...regForm, vehicleName: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 rounded p-1.5 text-white"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Registration Plate</label>
              <input
                type="text"
                value={regForm.vehicleNumber}
                onChange={(e) => setRegForm({ ...regForm, vehicleNumber: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 rounded p-1.5 text-white font-mono uppercase"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isRegistering}
            className="w-full bg-amber-600 hover:bg-amber-500 text-slate-950 text-xxs font-extrabold p-2.5 rounded-xl transition-all cursor-pointer"
          >
            {isRegistering ? 'Registering...' : 'JOIN DRIVERS GUILD'}
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          
          {/* Active Job alert HUD */}
          <div className="bg-slate-950 border border-amber-950 p-3 rounded-lg flex items-center justify-between text-xxs">
            <div className="flex items-center gap-2">
              <img src={driver.avatar} className="w-8 h-8 rounded-full border border-amber-500/30 object-cover" />
              <div>
                <span className="font-bold text-white block">{driver.name} (ACTIVE)</span>
                <span className="font-mono text-xxxxs text-amber-400 block leading-nonem mt-0.5">{driver.vehicleName} • {driver.vehicleNumber}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="font-mono text-xxxxs text-yellow-500 bg-yellow-950 px-1 py-0.5 rounded font-bold">★ {driver.rating}</span>
            </div>
          </div>

          <div className="h-px bg-slate-800"></div>

          <div>
            <h4 className="text-xxs font-bold text-gray-300 uppercase tracking-wider mb-2">Allocated Dispatch queues ({activeJobs.length})</h4>
            
            {activeJobs.length === 0 ? (
              <div className="p-5 text-center text-gray-500 text-xxs font-mono rounded bg-slate-950/80 border border-slate-900">
                [WAITING FOR CLIENT TRIP DISPATCHES...]
              </div>
            ) : (
              <div className="space-y-3">
                {activeJobs.map((job) => (
                  <div key={job.id} className="p-3 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
                    <div className="flex items-center justify-between text-xxs">
                      <span className="font-mono text-xxxxs font-bold text-amber-400 bg-amber-950/50 px-1.5 py-0.5 rounded uppercase">
                        JOB ID: {job.id}
                      </span>
                      <span className="font-mono text-xxxxs text-yellow-400 tracking-wide">
                        EST FARE VALUE: ₹{job.fare}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xxs font-sans">
                      <div className="p-2 bg-slate-900 border border-slate-850 rounded-lg">
                        <span className="text-gray-500 text-xxxxs uppercase block mb-0.5">Pickup Station</span>
                        <span className="truncate block font-medium max-w-[120px] text-gray-200">{job.pickup.name}</span>
                      </div>
                      <div className="p-2 bg-slate-900 border border-slate-850 rounded-lg">
                        <span className="text-gray-500 text-xxxxs uppercase block mb-0.5">Destination target</span>
                        <span className="truncate block font-medium max-w-[120px] text-gray-200">{job.destination.name}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xxxxs text-gray-400 font-mono">
                      <span>CLIENT: {job.userName}</span>
                      <span>•</span>
                      <span>PHONE: {job.userPhone}</span>
                    </div>

                    {/* ACTIONS BASED ON STATUS */}
                    <div className="border-t border-slate-900 pt-3 flex items-center justify-between gap-3">
                      
                      {job.status === 'ACCEPTED' && (
                        <div className="flex-1 flex gap-2 items-center">
                          <div className="relative flex-1">
                            <KeyRound className="absolute left-2.5 top-1.5 w-4 h-4 text-amber-500" />
                            <input
                              type="text"
                              maxLength={4}
                              placeholder="Input User Ride OTP (4-digit)"
                              value={otpInput}
                              onChange={(e) => setOtpInput(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 text-xxs font-mono rounded-lg pl-8 pr-2.5 py-1.5 text-center focus:outline-none focus:border-amber-500"
                            />
                          </div>
                          <button
                            onClick={() => handleVerifyOtp(job)}
                            className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-extrabold text-xxxxs px-3 py-1.5 rounded uppercase cursor-pointer flex items-center gap-1"
                          >
                            <PlayCircle className="w-3.5 h-3.5" />
                            <span>Verify Code</span>
                          </button>
                        </div>
                      )}

                      {job.status === 'IN_PROGRESS' && (
                        <button
                          onClick={() => updateRideStatus(job.id, 'COMPLETED')}
                          className="w-full bg-green-600 hover:bg-green-500 text-white font-extrabold text-xxs p-2 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>ARRIVED - COMPLETE TRIP</span>
                        </button>
                      )}

                      {/* Helper indicator of current code */}
                      <span className="font-mono text-xxxxs text-gray-400">
                        {job.status === 'ACCEPTED' ? `(Simulator cheat: client secure OTP is ${job.otp})` : 'Trip active, tracing on grid.'}
                      </span>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
