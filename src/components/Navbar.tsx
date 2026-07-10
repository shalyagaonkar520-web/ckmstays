import React from 'react';
import { User, Driver } from '../types';
import { Compass, Wallet, LogIn, ChevronDown, UserCheck, ShieldAlert, Award, Grid, Menu } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  activeTab: 'BOOK' | 'HISTORY' | 'ADMIN' | 'DRIVER';
  onNavigate: (tab: 'BOOK' | 'HISTORY' | 'ADMIN' | 'DRIVER') => void;
  onOpenAuth: () => void;
  onOpenWallet: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Navbar({
  user,
  activeTab,
  onNavigate,
  onOpenAuth,
  onOpenWallet,
  darkMode,
  onToggleDarkMode
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-blue-900/40 text-white tracking-tight shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo with Compass */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('BOOK')}>
            <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-tr from-blue-700 to-cyan-500 rounded-lg shadow-lg shadow-blue-500/20 active:scale-95 transition-transform">
              <Compass className="w-6 h-6 text-white animate-spin-slow" />
              <div className="absolute inset-0.5 rounded-md border border-white/20"></div>
            </div>
            <div>
              <span className="font-sans font-extrabold tracking-tighter text-lg leading-none block bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent">
                EXTREME
              </span>
              <span className="font-mono text-xxxxs text-blue-400 tracking-widest leading-none block uppercase">
                TRAVEL & DISPATCH
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 font-sans text-sm font-medium">
            <button
              onClick={() => { onNavigate('BOOK'); setMenuOpen(false); }}
              className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === 'BOOK'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                  : 'text-gray-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              Book Trip
            </button>
            
            <button
              onClick={() => { onNavigate('HISTORY'); setMenuOpen(false); }}
              className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === 'HISTORY'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                  : 'text-gray-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              My Bookings
            </button>

            {user?.isAdmin && (
              <button
                onClick={() => { onNavigate('ADMIN'); setMenuOpen(false); }}
                className={`px-4 py-2 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                  activeTab === 'ADMIN'
                    ? 'bg-blue-900/80 text-blue-300 border border-blue-700/50'
                    : 'text-gray-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Grid className="w-4 h-4 text-blue-400" />
                <span>Admin Fleet</span>
              </button>
            )}

            <button
              onClick={() => { onNavigate('DRIVER'); setMenuOpen(false); }}
              className={`px-4 py-2 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                activeTab === 'DRIVER'
                  ? 'bg-amber-950/80 text-amber-300 border border-amber-700/50'
                  : 'text-gray-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <UserCheck className="w-4 h-4 text-amber-400" />
              <span>Driver HUD</span>
            </button>
          </div>

          {/* Wallet and Auth Trigger Panel */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center gap-3 bg-slate-900/80 border border-blue-900/30 rounded-xl p-1 px-3">
                {/* Simulated Wallet Indicator */}
                <button
                  onClick={onOpenWallet}
                  className="flex items-center gap-1.5 cursor-pointer hover:bg-blue-950/50 p-1.5 rounded-lg transition-colors group"
                >
                  <Wallet className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                  <span className="font-mono text-xs font-bold text-gray-200">
                    ₹{user.balance.toLocaleString()}
                  </span>
                  <span className="text-xxs font-mono text-blue-500 bg-blue-950 px-1 py-0.5 rounded cursor-pointer">
                    + TOPUP
                  </span>
                </button>

                <div className="h-6 w-px bg-slate-800"></div>

                {/* Profile Avatar */}
                <div className="flex items-center gap-2">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border border-blue-500/40 object-cover"
                  />
                  <div>
                    <span className="text-xs font-medium block leading-3 max-w-[100px] truncate">
                      {user.name}
                    </span>
                    <span className="font-mono text-xxxxs text-slate-400 block tracking-wider mt-0.5">
                      {user.phone}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 border border-blue-500/30 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-blue-900/20 active:scale-95 transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Simulate Login</span>
              </button>
            )}

            {/* Micro theme toggle wrapper */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-blue-700/30 text-gray-400 hover:text-white transition-all cursor-pointer"
              title="Toggle ambient background"
            >
              <span className="text-xs font-mono">{darkMode ? '🌙 DARK' : '☀️ LIGHT'}</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-3">
            {user && (
              <button
                onClick={onOpenWallet}
                className="flex items-center gap-1 bg-slate-900 border border-blue-900/40 p-1.5 px-2.5 rounded-lg"
              >
                <Wallet className="w-3.5 h-3.5 text-blue-400" />
                <span className="font-mono text-xs font-bold">₹{user.balance}</span>
              </button>
            )}
            
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white bg-slate-900"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Responsive Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-950 border-t border-slate-900 px-4 pt-3 pb-4 space-y-2">
          <button
            onClick={() => { onNavigate('BOOK'); setMenuOpen(false); }}
            className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium block ${
              activeTab === 'BOOK' ? 'bg-blue-600 text-white' : 'text-gray-300'
            }`}
          >
            Book Trip
          </button>
          <button
            onClick={() => { onNavigate('HISTORY'); setMenuOpen(false); }}
            className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium block ${
              activeTab === 'HISTORY' ? 'bg-blue-600 text-white' : 'text-gray-300'
            }`}
          >
            My Bookings
          </button>
          {user?.isAdmin && (
            <button
              onClick={() => { onNavigate('ADMIN'); setMenuOpen(false); }}
              className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium block text-blue-300 ${
                activeTab === 'ADMIN' ? 'bg-blue-950' : ''
              }`}
            >
              Admin Fleet
            </button>
          )}
          <button
            onClick={() => { onNavigate('DRIVER'); setMenuOpen(false); }}
            className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium block text-amber-300 ${
              activeTab === 'DRIVER' ? 'bg-amber-950/20' : ''
            }`}
          >
            Driver Portal HUD
          </button>

          <div className="h-px bg-slate-900 my-2"></div>

          {!user ? (
            <button
              onClick={() => { onOpenAuth(); setMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 p-2.5 rounded-lg font-semibold text-sm"
            >
              <LogIn className="w-4 h-4" />
              <span>Simulate Login</span>
            </button>
          ) : (
            <div className="p-2 bg-slate-900 rounded-lg flex items-center gap-3">
              <img src={user.avatar} className="w-8 h-8 rounded-full border border-blue-500" />
              <div>
                <span className="text-xs font-medium block text-white">{user.name}</span>
                <span className="text-xxs font-mono text-gray-400 block">{user.phone}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
