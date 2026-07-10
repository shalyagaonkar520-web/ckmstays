import React, { useState, useEffect } from 'react';
import { Coupon } from '../types';
import { Gift, AlertCircle, Copy, Check } from 'lucide-react';

export default function OffersCoupons() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/coupons')
      .then(res => res.json())
      .then(data => setCoupons(data))
      .catch(() => {});
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  return (
    <div id="offers-section" className="bg-slate-900 border border-blue-900/30 rounded-2xl p-6 shadow-xl text-white">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-yellow-600 to-amber-500 flex items-center justify-center">
          <Gift className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="font-sans font-extrabold text-base">Offers & Promotion Vouchers</h3>
          <p className="font-sans text-xxxxs text-gray-400">Apply these verified dispatch coupons inside checkout to trigger instant reductions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coupons.map((coupon, idx) => (
          <div
            key={`coupon-${idx}`}
            className="p-4 bg-slate-950 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 group relative overflow-hidden"
          >
            
            {/* Visual ticket border notches */}
            <div className="absolute top-1/2 -left-2 w-4 h-4 rounded-full bg-slate-900 -translate-y-1/2"></div>
            <div className="absolute top-1/2 -right-2 w-4 h-4 rounded-full bg-slate-900 -translate-y-1/2"></div>
            
            <div className="space-y-1 pl-3">
              <div className="flex items-center gap-1.5">
                <span className="font-sans text-xs font-bold text-gray-100 uppercase">{coupon.code}</span>
                <span className="font-mono text-xxxxs text-yellow-500 bg-yellow-950 px-1 py-0.5 rounded font-bold">
                  {coupon.discountPercent}% OFF
                </span>
              </div>
              <p className="font-sans text-xxs text-gray-400 font-light pr-4">{coupon.description}</p>
              <span className="font-mono text-xxxxs text-gray-500 block">
                MIN BOOKING: ₹{coupon.minBookingValue} • MAX SAVING: ₹{coupon.maxDiscount}
              </span>
            </div>

            <button
              onClick={() => handleCopyCode(coupon.code)}
              className="flex items-center gap-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-blue-400 p-2 rounded-lg text-xxs font-semibold tracking-wider font-mono text-cyan-400 cursor-pointer transition-all ml-auto focus:outline-none"
            >
              {copiedCode === coupon.code ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-400" />
                  <span className="text-green-400">COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-105 transition-transform" />
                  <span>COPY CODE</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-2.5 bg-blue-950/25 border border-blue-500/10 rounded-xl p-3.5 mt-5">
        <AlertCircle className="w-4.5 h-4.5 text-blue-400 shrink-0 mt-0.5" />
        <p className="font-sans text-xxs text-gray-400 leading-normal">
          <strong>Applying Coupons:</strong> Only one code is valid per ride booking request or reservation. Coupon validation thresholds must match invoice figures to complete authorization.
        </p>
      </div>

    </div>
  );
}
