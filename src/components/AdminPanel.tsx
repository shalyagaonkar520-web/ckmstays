import React, { useState, useEffect } from 'react';
import { User, Driver } from '../types';
import { ShieldCheck, BarChart3, Users, Landmark, Truck, ToggleLeft, ToggleRight, CheckCircle2, RotateCw, Car, Bike } from 'lucide-react';

interface Metrics {
  revenue: {
    total: number;
    rides: number;
    hotels: number;
    tours: number;
  };
  counts: {
    rides: number;
    completed: number;
    cancelled: number;
    drivers: number;
    users: number;
    hotelsBooked: number;
    toursBooked: number;
  };
  fleetBreakdown: {
    taxi: number;
    auto: number;
    bike: number;
  };
}

export default function AdminPanel() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAdminData = () => {
    setLoading(true);
    
    // Fetch metrics
    fetch('/api/admin/metrics')
      .then(res => res.json())
      .then(data => setMetrics(data))
      .catch(() => {});

    // Fetch drivers
    fetch('/api/admin/drivers')
      .then(res => res.json())
      .then(data => setDrivers(data))
      .catch(() => {});

    // Fetch users
    fetch('/api/admin/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(() => {});

    setLoading(false);
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleToggleDriverStatus = (driverId: string) => {
    fetch('/api/admin/drivers/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ driverId })
    })
      .then(res => res.json())
      .then(data => {
        setDrivers(data);
        fetchAdminData(); // refresh metrics breakdown
      });
  };

  return (
    <div id="system-stats" className="bg-slate-900 border border-blue-900/30 rounded-2xl p-5 sm:p-6 shadow-2xl text-white">
      
      {/* Admin Title Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-blue-900/40 border border-blue-600/30 rounded-lg flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="font-sans font-extrabold text-base">Fleet Operations Dashboard</h3>
            <span className="font-mono text-xxxxs text-slate-400 uppercase tracking-widest block mt-0.5">Admin Security Portal</span>
          </div>
        </div>
        
        <button
          onClick={fetchAdminData}
          disabled={loading}
          className="flex items-center gap-1 text-xxxxs font-mono text-cyan-400 hover:text-white uppercase tracking-wider cursor-pointer"
        >
          <RotateCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          <span>[RE-SYNC METRICS]</span>
        </button>
      </div>

      {/* Metrics Cards Grid */}
      {metrics && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-850">
            <div className="flex items-center justify-between text-gray-400 mb-1">
              <span className="font-mono text-xxxxs uppercase tracking-wider block">Gross Turnover</span>
              <Landmark className="w-4 h-4 text-blue-400" />
            </div>
            <span className="text-sm font-extrabold block font-mono">₹{metrics.revenue.total.toLocaleString()}</span>
            <span className="text-xxxxx text-slate-500 font-mono tracking-wider block mt-1">SIMULATED SALES VOLUME</span>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-850">
            <div className="flex items-center justify-between text-gray-400 mb-1">
              <span className="font-mono text-xxxxs uppercase tracking-wider block">Active Fleet Size</span>
              <Truck className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="text-sm font-extrabold block font-mono">
              {metrics.counts.drivers} Operators
            </span>
            <div className="flex items-center gap-2 text-xxxxs text-gray-500 font-mono mt-1">
              <span>TAXI: {metrics.fleetBreakdown.taxi}</span>
              <span>•</span>
              <span>BIKE: {metrics.fleetBreakdown.bike}</span>
            </div>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-850">
            <div className="flex items-center justify-between text-gray-400 mb-1">
              <span className="font-mono text-xxxxs uppercase tracking-wider block">Ride Dispatches</span>
              <BarChart3 className="w-4 h-4 text-indigo-400" />
            </div>
            <span className="text-sm font-extrabold block font-mono">{metrics.counts.rides} Requests</span>
            <div className="flex items-center gap-2 text-xxxxs text-green-450 font-mono mt-1">
              <span>SUCC: {metrics.counts.completed}</span>
              <span>•</span>
              <span className="text-red-400">FAIL: {metrics.counts.cancelled}</span>
            </div>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-850">
            <div className="flex items-center justify-between text-gray-400 mb-1">
              <span className="font-mono text-xxxxs uppercase tracking-wider block">Registrar Clients</span>
              <Users className="w-4 h-4 text-yellow-500" />
            </div>
            <span className="text-sm font-extrabold block font-mono">{metrics.counts.users} Clients</span>
            <span className="text-xxxxx text-slate-500 font-mono tracking-wider block mt-1">OTP ENABLED CREDENTIALS</span>
          </div>

        </div>
      )}

      {/* SVG Financial Segment Breakdown Visualizer */}
      {metrics && (
        <div className="bg-slate-950 rounded-xl border border-slate-850 p-4 mb-6">
          <span className="font-mono text-xxxxs text-slate-400 uppercase block tracking-wider mb-3">Revenue Segment Streams (Simulated Segment Proportion)</span>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Custom vector progress bars */}
            <div className="flex-1 w-full space-y-2.5">
              {[
                { label: 'Cab Sedan Dispatches', value: metrics.revenue.rides, pct: metrics.revenue.total > 0 ? (metrics.revenue.rides / metrics.revenue.total) * 100 : 0, color: 'bg-blue-500' },
                { label: 'Resort Reserves', value: metrics.revenue.hotels, pct: metrics.revenue.total > 0 ? (metrics.revenue.hotels / metrics.revenue.total) * 100 : 0, color: 'bg-cyan-500' },
                { label: 'Tours & Journeys', value: metrics.revenue.tours, pct: metrics.revenue.total > 0 ? (metrics.revenue.tours / metrics.revenue.total) * 100 : 0, color: 'bg-indigo-500' }
              ].map((segment) => (
                <div key={segment.label} className="space-y-1 text-xxs">
                  <div className="flex justify-between font-sans">
                    <span className="text-gray-300 font-light">{segment.label}</span>
                    <span className="font-mono font-bold text-gray-200">₹{segment.value.toLocaleString()} ({Math.round(segment.pct)}%)</span>
                  </div>
                  <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className={`h-full ${segment.color} rounded-full transition-all`} style={{ width: `${segment.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Drivers List and User List grids */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* On-Duty Drivers Fleet */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-sans font-bold text-xs">Afield Driver Fleet ({drivers.length})</h4>
            <span className="font-mono text-xxxxs text-gray-500 uppercase">Status Modifiers</span>
          </div>

          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
            {drivers.map((drv) => (
              <div key={drv.id} className="p-2.5 bg-slate-950 rounded-lg border border-slate-850 flex items-center justify-between text-xxs">
                <div className="flex items-center gap-2">
                  <img src={drv.avatar} className="w-8 h-8 rounded-full border border-slate-700 object-cover" />
                  <div>
                    <span className="font-medium text-white block">{drv.name}</span>
                    <span className="font-mono text-xxxxs text-gray-400 block mt-0.5">{drv.vehicleName} • {drv.vehicleType}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className={`font-mono text-xxxxs px-1.5 py-0.5 rounded font-bold ${
                      drv.status === 'ONLINE' ? 'bg-green-950/70 text-green-400' :
                      drv.status === 'BUSY' ? 'bg-indigo-950/70 text-indigo-400' :
                      'bg-red-950/70 text-red-400'
                    }`}>
                      {drv.status}
                    </span>
                    <span className="font-mono text-xxxxs text-yellow-500 block mt-0.5">★ {drv.rating}</span>
                  </div>

                  <button
                    onClick={() => handleToggleDriverStatus(drv.id)}
                    disabled={drv.status === 'BUSY'}
                    className="p-1 rounded hover:bg-slate-900 text-gray-400 hover:text-white transition-colors cursor-pointer disabled:opacity-30"
                    title="Toggle operators status"
                  >
                    {drv.status === 'ONLINE' ? (
                      <ToggleRight className="w-6 h-6 text-green-500" />
                    ) : drv.status === 'OFFLINE' ? (
                      <ToggleLeft className="w-6 h-6 text-gray-500" />
                    ) : (
                      <ToggleRight className="w-6 h-6 text-yellow-500 opacity-55" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Users Data List */}
        <div className="space-y-3">
          <h4 className="font-sans font-bold text-xs">Registrar Clients List ({users.length})</h4>
          
          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
            {users.map((client) => (
              <div key={client.id} className="p-2.5 bg-slate-950 rounded-lg border border-slate-850 flex items-center justify-between text-xxs">
                <div className="flex items-center gap-2">
                  <img src={client.avatar} className="w-8 h-8 rounded-full border border-slate-700 object-cover animate-pulse-slow" />
                  <div>
                    <span className="font-medium text-white block flex items-center gap-1">
                      <span>{client.name}</span>
                      {client.isAdmin && <span className="text-xxxxx font-mono bg-blue-950 border border-blue-500/20 px-1 rounded text-blue-300">ADMIN</span>}
                    </span>
                    <span className="font-mono text-xxxxs text-gray-400 block leading-none mt-0.5">{client.phone} • {client.email}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono text-xxxs text-cyan-400 tracking-wide font-extrabold block">₹{client.balance}</span>
                  <span className="text-xxxxx text-slate-500 tracking-wider font-mono block uppercase">WALLET BAL</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
