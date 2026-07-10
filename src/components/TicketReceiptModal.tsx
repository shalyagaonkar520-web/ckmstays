import React from 'react';
import { Check, ShieldCheck, Calendar, Users, MapPin, X, Award, AlertCircle } from 'lucide-react';

interface TicketReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingType: 'HOTEL' | 'TOUR';
  details: {
    title: string;
    location: string;
    dateStart: string;
    dateEnd?: string;
    guests: number;
    extraInfo?: string;
    fare: number;
    rooms?: number;
  } | null;
}

export default function TicketReceiptModal({
  isOpen,
  onClose,
  bookingType,
  details
}: TicketReceiptModalProps) {
  if (!isOpen || !details) return null;

  const voucherId = `XT-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
      
      {/* Container Ticket Board */}
      <div className="relative max-w-sm w-full bg-slate-950 border border-blue-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/10 text-white font-sans animate-scale-up">
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-0 w-full h-32 bg-blue-500/15 rounded-b-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Control Bar (Close Icon) */}
        <div className="absolute top-4 right-4 z-20">
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Ticket Header Brand */}
        <div className="p-6 text-center border-b border-slate-900 pb-5 pt-7">
          <div className="inline-flex items-center gap-1.5 bg-blue-950 border border-blue-500/20 py-1 px-3.5 rounded-full mb-3 shadow">
            <Award className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-mono text-[8px] font-bold tracking-widest text-blue-300 uppercase">
              {bookingType === 'HOTEL' ? 'VIP ACCOMMODATION' : 'EXCLUSIVE ADVENTURE'}
            </span>
          </div>
          
          <h3 className="font-sans font-black text-base tracking-widest text-slate-100 uppercase">
            E X T R E M E &nbsp; T R A V E L
          </h3>
          <span className="font-mono text-xxxxs text-gray-500 uppercase tracking-widest">Digital Boarding Pass receipt</span>
        </div>

        {/* Core Ticket Divider Cutout Left and Right (Voucher style!) */}
        <div className="relative h-1">
          <div className="absolute -left-3.5 -top-3 w-7 h-7 bg-black rounded-full border-r border-slate-800" />
          <div className="absolute -right-3.5 -top-3 w-7 h-7 bg-black rounded-full border-l border-slate-800" />
          <div className="border-t border-dashed border-slate-850 mx-6 pt-1" />
        </div>

        {/* Ticket Main Content */}
        <div className="p-6 space-y-5">
          
          {/* Confirmed Badge */}
          <div className="flex items-center gap-3 bg-emerald-950/60 p-3 rounded-2xl border border-emerald-500/20 text-xxs">
            <Check className="w-4.5 h-4.5 text-emerald-400 stroke-[3] shrink-0" />
            <div>
              <span className="text-emerald-300 font-extrabold block">BOOKING CONFIRMED</span>
              <span className="font-mono text-xxxxs text-slate-400">RUPAY LEDGER SECURED • {voucherId}</span>
            </div>
          </div>

          <div className="space-y-4">
            
            {/* Title description */}
            <div>
              <span className="font-mono text-xxxxs text-gray-500 uppercase block tracking-wider">Journey Target</span>
              <h4 className="font-sans font-extrabold text-sm text-white">{details.title}</h4>
              <p className="font-sans text-xxxxs text-gray-400 flex items-center gap-1 mt-1 font-light">
                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <span>{details.location}</span>
              </p>
            </div>

            {/* Travel metrics grid */}
            <div className="grid grid-cols-2 gap-4 text-xxs border-t border-b border-slate-900 py-3.5">
              
              <div className="space-y-1">
                <span className="font-mono text-xxxxs text-gray-500 uppercase block tracking-wider flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-blue-400" />
                  <span>DEPARTURE DATE</span>
                </span>
                <span className="font-mono font-bold text-gray-200">{details.dateStart}</span>
              </div>

              {details.dateEnd ? (
                <div className="space-y-1">
                  <span className="font-mono text-xxxxs text-gray-500 uppercase block tracking-wider flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    <span>RETURN DATE</span>
                  </span>
                  <span className="font-mono font-bold text-gray-200">{details.dateEnd}</span>
                </div>
              ) : (
                <div className="space-y-1">
                  <span className="font-mono text-xxxxs text-gray-500 uppercase block tracking-wider flex items-center gap-1">
                    <Award className="w-3 h-3 text-indigo-400" />
                    <span>CLASS STATUS</span>
                  </span>
                  <span className="font-mono font-bold text-indigo-400 uppercase">PLATINUM ADVENTURE</span>
                </div>
              )}

              <div className="space-y-1">
                <span className="font-mono text-xxxxs text-gray-500 uppercase block tracking-wider flex items-center gap-1">
                  <Users className="w-3 h-3 text-teal-400" />
                  <span>TOTAL PASSENGERS</span>
                </span>
                <span className="font-sans font-bold text-gray-200">{details.guests} Guest(s)</span>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-xxxxs text-gray-500 uppercase block tracking-wider">
                  {bookingType === 'HOTEL' ? '🛏️ ACCORDED ROOMS' : '🧭 EXPEDITIONS'}
                </span>
                <span className="font-sans font-bold text-gray-200">
                  {bookingType === 'HOTEL' ? `${details.rooms || 1} Deluxe Room(s)` : 'Curated Itinerary'}
                </span>
              </div>

            </div>

            {/* Price section */}
            <div className="flex items-center justify-between font-sans bg-slate-950 p-3 rounded-2xl border border-slate-900 text-xxs">
              <span className="text-slate-400 uppercase tracking-wider font-mono text-xxxxs">Paid via Extreme Wallet:</span>
              <strong className="text-sm font-black text-blue-400">₹{details.fare.toLocaleString()}</strong>
            </div>

          </div>

          {/* Simulated digital barcode */}
          <div className="pt-2 text-center space-y-2">
            
            {/* Minimal SVG Barcode lines */}
            <div className="h-9 w-full bg-white/5 rounded-md flex items-center justify-center gap-0.5 px-6 py-1.5">
              {[1, 3, 1, 2, 4, 1, 2, 3, 1, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1].map((barSize, idx) => (
                <div
                  key={`bar-${idx}`}
                  className="h-full bg-slate-300"
                  style={{ width: `${barSize * 1.5}px` }}
                />
              ))}
            </div>
            
            <p className="font-mono text-7px text-gray-500 tracking-widest uppercase">
              BARCODE VERIFICATION KEY: {voucherId}-PLAT-{bookingType}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-blue-600 hover:bg-blue-500 hover:scale-[1.01] active:scale-95 text-xs font-black tracking-widest uppercase py-3 rounded-2xl transition-all cursor-pointer shadow-lg shadow-blue-500/10 text-white flex items-center justify-center gap-1"
          >
            <span>DISMISS & SAVE PASS</span>
          </button>

        </div>

      </div>

    </div>
  );
}
