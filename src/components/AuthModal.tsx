import React, { useState } from 'react';
import { User } from '../types';
import { X, User as UserIcon, Mail } from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signInAnonymously } from 'firebase/auth';

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export default function AuthModal({ onClose, onLoginSuccess }: AuthModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      
      const user: User = {
        id: firebaseUser.uid,
        name: firebaseUser.displayName || 'Traveler',
        phone: firebaseUser.phoneNumber || '',
        email: firebaseUser.email || '',
        avatar: firebaseUser.photoURL || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        balance: 1000, // Preload some balance for simulation
        isDriver: false,
        isAdmin: false
      };
      
      onLoginSuccess(user);
      onClose();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to authenticate with Google');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInAnonymously(auth);
      const firebaseUser = result.user;
      
      const user: User = {
        id: firebaseUser.uid,
        name: 'Guest Explorer',
        phone: '',
        email: 'guest@extremetravel.com',
        avatar: 'https://ui-avatars.com/api/?name=Guest+Explorer&background=0D8ABC&color=fff',
        balance: 500, // Preload some balance for simulation
        isDriver: false,
        isAdmin: false
      };
      
      onLoginSuccess(user);
      onClose();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to authenticate as Guest');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 font-sans text-white transition-opacity duration-300">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-[0_0_40px_rgba(37,99,235,0.15)] overflow-hidden">
        
        {/* Abstract background gradient */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800/50 hover:bg-slate-700 text-gray-400 hover:text-white transition-all cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="relative z-10 text-center space-y-3 mb-8">
          <div className="mx-auto w-16 h-16 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 mb-4 transform rotate-3">
            <UserIcon className="w-8 h-8 text-white -rotate-3" />
          </div>
          <h2 className="font-extrabold text-3xl tracking-tight text-white">Welcome Back</h2>
          <p className="text-sm text-slate-400 font-medium">Log in to unlock exclusive stays and rides.</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="relative z-10 space-y-4">
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="group w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-slate-900 font-bold p-4 rounded-xl transition-all shadow-md cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="text-[15px]">Continue with Google</span>
          </button>

          <div className="flex items-center gap-3 py-2">
            <div className="h-px bg-slate-800 flex-1"></div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Or</span>
            <div className="h-px bg-slate-800 flex-1"></div>
          </div>

          <button
            onClick={handleGuestLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-600 text-white font-bold p-4 rounded-xl transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <Mail className="w-5 h-5 text-slate-400" />
            <span className="text-[15px]">Continue as Guest</span>
          </button>
        </div>

        <p className="relative z-10 text-xs text-center text-slate-500 mt-8 font-medium">
          By continuing, you agree to our <a href="#" className="text-blue-400 hover:underline">Terms of Service</a> and <a href="#" className="text-blue-400 hover:underline">Privacy Policy</a>.
        </p>

      </div>
    </div>
  );
}
