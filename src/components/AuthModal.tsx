import React, { useState } from 'react';
import { User } from '../types';
import { LogIn, Compass, Smartphone, Chrome, X, KeySquare } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export default function AuthModal({ onClose, onLoginSuccess }: AuthModalProps) {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [authStep, setAuthStep] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');
  const [loading, setLoading] = useState(false);

  // Auto bypass fast credentials option so testers don't get stuck typing
  const handleGoogleMockBypass = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: "+91 98000 00000",
          email: "shalyagaonkar@gmail.com",
          name: "Ananya Gaonkar",
          avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
        })
      });

      const data = await response.json();
      if (response.ok) {
        onLoginSuccess(data);
        onClose();
      }
    } catch {
      alert("Verification server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone && !email) {
      alert("Provide either phone or email key.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: phone || "+91 91111 22222",
          email: email || "rider@extremetravel.com",
          name: name || "Explorer Cadet"
        })
      });

      const data = await response.json();
      if (response.ok) {
        onLoginSuccess(data);
        onClose();
      }
    } catch {
      alert("Verification server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 font-sans text-white animate-fade-in">
      <div className="relative w-full max-w-sm bg-slate-900 border border-blue-900/40 rounded-2xl p-6 shadow-2xl space-y-4">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded bg-slate-850 hover:bg-slate-800 text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Brand Header */}
        <div className="text-center space-y-1">
          <div className="w-10 h-10 mx-auto bg-gradient-to-tr from-blue-700 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
            <Compass className="w-6 h-6 text-white animate-spin-slow" />
          </div>
          <h3 className="font-extrabold text-base tracking-tight pt-1">Extreme Dispatch Guild</h3>
          <p className="text-xxxxs text-gray-400 font-mono tracking-widest uppercase">Select simulated gateway access</p>
        </div>

        {/* Bypass Helper Button */}
        <button
          onClick={handleGoogleMockBypass}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-blue-500 p-3 rounded-xl text-xxs font-bold text-gray-200 transition-all cursor-pointer"
        >
          <Chrome className="w-4.5 h-4.5 text-blue-400" />
          <span>Simulation Direct login (Ananya Gaonkar)</span>
        </button>

        {/* Separator line */}
        <div className="flex items-center gap-2 font-mono text-xxxxs text-gray-500 tracking-wider">
          <div className="h-px bg-slate-800 flex-1"></div>
          <span>OR MANUALLY KEY</span>
          <div className="h-px bg-slate-800 flex-1"></div>
        </div>

        {/* Manual Forms */}
        <form onSubmit={handleManualLogin} className="space-y-3 text-xxs">
          <div>
            <label className="block text-slate-400 mb-1">Passanger Name</label>
            <input
              type="text"
              placeholder="Explorer Cadet"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Phone Number (+91)</label>
            <div className="relative">
              <Smartphone className="absolute left-2.5 top-2 w-4 h-4 text-gray-400" />
              <input
                type="tel"
                placeholder="+91 99999 88888"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 p-2 text-white outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Email Coordinates</label>
            <input
              type="email"
              placeholder="explore@extreme.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-extrabold p-2.5 rounded-xl transition-colors cursor-pointer text-xxs uppercase tracking-wider"
          >
            {loading ? 'Authenticating...' : 'Authorize Simulation Code'}
          </button>
        </form>

        <p className="text-xxxxs text-center text-gray-500 leading-normal">
          🔒 Fast bypass mode initializes built-in configurations comprising active wallets, admin panels, and driver tables instantaneously.
        </p>

      </div>
    </div>
  );
}
