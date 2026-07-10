import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Sliders, 
  Phone, 
  Sun, 
  Moon, 
  Compass, 
  MapPin, 
  Star, 
  Sparkles,
  ChevronRight,
  Heart,
  ExternalLink,
  Calendar,
  Users,
  CheckCircle,
  HelpCircle,
  ShieldCheck,
  Plane,
  Home,
  Menu,
  X,
  Share2
} from 'lucide-react';

interface HotelCard {
  code: string;
  minBudget: number;
  maxBudget: number;
  description: string;
  image: string;
  rating: number;
  reviewsCount: number;
  amenities: string[];
  altitude: string;
  type: 'ROOM' | 'RESORT';
}

const ROOMS_DATA: HotelCard[] = [
  {
    code: 'CHIK001',
    minBudget: 500,
    maxBudget: 1000,
    description: 'Comfortable budget friendly bamboo rooms for a relaxing mountain stay.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&auto=format&fit=crop&q=80',
    rating: 4.3,
    reviewsCount: 120,
    amenities: ['WiFi', 'Parking', 'Food', 'Pool'],
    altitude: '1,050m',
    type: 'ROOM'
  },
  {
    code: 'CHIK002',
    minBudget: 1000,
    maxBudget: 2000,
    description: 'Premium plantation view rose wood suites with majestic sunrise mist views.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80',
    rating: 4.4,
    reviewsCount: 98,
    amenities: ['WiFi', 'Parking', 'Food', 'Pool'],
    altitude: '1,210m',
    type: 'ROOM'
  },
  {
    code: 'CHIK003',
    minBudget: 2000,
    maxBudget: 3500,
    description: 'High scenic glass cottage structures with astronomical telescope stargazing.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&auto=format&fit=crop&q=80',
    rating: 4.5,
    reviewsCount: 156,
    amenities: ['WiFi', 'Parking', 'Food', 'Pool'],
    altitude: '1,420m',
    type: 'ROOM'
  },
  {
    code: 'CHIK004',
    minBudget: 3500,
    maxBudget: 5000,
    description: 'VVIP A-frame modern pine chalet with real fireplace, private master helper.',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    reviewsCount: 110,
    amenities: ['WiFi', 'Parking', 'Food', 'Pool'],
    altitude: '1,590m',
    type: 'ROOM'
  },
  {
    code: 'CHIK005',
    minBudget: 5000,
    maxBudget: 8000,
    description: 'Premium presidential colonial sanctuary with temperature-regulated plunge oasis.',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 89,
    amenities: ['WiFi', 'Parking', 'Food', 'Pool'],
    altitude: '1,780m',
    type: 'ROOM'
  }
];

const RESORTS_DATA: HotelCard[] = [
  {
    code: 'CHIK001',
    minBudget: 500,
    maxBudget: 1000,
    description: 'Eco friendly glamping and wood cabins overlooking evergreen slopes.',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&auto=format&fit=crop&q=80',
    rating: 4.3,
    reviewsCount: 112,
    amenities: ['WiFi', 'Parking', 'Food', 'Pool'],
    altitude: '980m',
    type: 'RESORT'
  },
  {
    code: 'CHIK002',
    minBudget: 1000,
    maxBudget: 2000,
    description: 'Lush green organic valley resort built along natural wild water streamways.',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&auto=format&fit=crop&q=80',
    rating: 4.4,
    reviewsCount: 85,
    amenities: ['WiFi', 'Parking', 'Food', 'Pool'],
    altitude: '1,150m',
    type: 'RESORT'
  },
  {
    code: 'CHIK003',
    minBudget: 2000,
    maxBudget: 3500,
    description: 'Hydrotherapy premium spa resort nested atop windy Mullayanagiri coordinates.',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&auto=format&fit=crop&q=80',
    rating: 4.5,
    reviewsCount: 145,
    amenities: ['WiFi', 'Parking', 'Food', 'Pool'],
    altitude: '1,390m',
    type: 'RESORT'
  },
  {
    code: 'CHIK004',
    minBudget: 3500,
    maxBudget: 5000,
    description: 'Stunning elevated treehouse resort overlooking endless coffee plantations.',
    image: 'https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    reviewsCount: 130,
    amenities: ['WiFi', 'Parking', 'Food', 'Pool'],
    altitude: '1,560m',
    type: 'RESORT'
  },
  {
    code: 'CHIK005',
    minBudget: 5000,
    maxBudget: 8000,
    description: 'Pinnacle cliffside luxury castle featuring heated infinity pools & safari trips.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 94,
    amenities: ['WiFi', 'Parking', 'Food', 'Pool'],
    altitude: '1,810m',
    type: 'RESORT'
  }
];

export default function ChikmagalurBooking() {
  // Navigation: 'EXPLORE' (Left mockup) | 'CHIKMAGALUR_MAIN' (Top Right mockup) | 'CHIK_STAYS' (Bottom Right mockup)
  const [currentScreen, setCurrentScreen] = useState<'EXPLORE' | 'CHIKMAGALUR_MAIN' | 'CHIK_STAYS'>('EXPLORE');
  const [selectedCategory, setSelectedCategory] = useState<'ROOM' | 'RESORT'>('ROOM');
  
  // States of search in homepage mockup
  const [searchDestination, setSearchDestination] = useState('Chikmagalur');
  const [checkInDate, setCheckInDate] = useState('21 May, 2025');
  const [checkOutDate, setCheckOutDate] = useState('22 May, 2025');
  const [guestsCount, setGuestsCount] = useState('2 Guests');

  // Stays filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [budgetSlider, setBudgetSlider] = useState<number>(3000);
  const [filterMode, setFilterMode] = useState<'BUDGET' | 'SEE_ALL'>('BUDGET');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // Quick feedback messages
  const [savedCodes, setSavedCodes] = useState<string[]>([]);
  const [toastText, setToastText] = useState<string | null>(null);

  useEffect(() => {
    // Force dark theme styling setup always for that high-end majestic dark background look in the design
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const showToast = (message: string) => {
    setToastText(message);
    setTimeout(() => {
      setToastText(null);
    }, 3000);
  };

  const activeStaysList = useMemo(() => {
    return selectedCategory === 'ROOM' ? ROOMS_DATA : RESORTS_DATA;
  }, [selectedCategory]);

  const filteredStays = useMemo(() => {
    return activeStaysList.filter((item) => {
      // Search Box filter
      const query = searchQuery.trim().toLowerCase();
      const matchSearch = !query || 
        item.code.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.altitude.toLowerCase().includes(query);

      // Budget sliding filter according to instructions
      // Show stay if the selected budget slider point is within or affordable for their min budget
      // We check if item's budget intervals accommodate the selected budget slider point
      // If client filters: they slide budget from 500 to 8000. It matches codes dynamically.
      let matchBudget = true;
      if (filterMode === 'BUDGET') {
        // Strict boundary matching the slider range intervals
        matchBudget = budgetSlider >= item.minBudget;
      }
      return matchSearch && matchBudget;
    });
  }, [activeStaysList, searchQuery, budgetSlider, filterMode]);

  // Razorpay Gateway State & Handlers
  const [activeBookingStay, setActiveBookingStay] = useState<HotelCard | null>(null);
  const [selectedBudgetTier, setSelectedBudgetTier] = useState<number>(3000);
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [successfulBooking, setSuccessfulBooking] = useState<{
    id: string;
    stayCode: string;
    description: string;
    amountPaid: number;
    transactionId: string;
    checkIn: string;
    checkOut: string;
  } | null>(null);

  // Load Razorpay checkout script
  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if ((window as any).Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleRazorpayPayment = async (item: HotelCard, chosenAmount: number) => {
    try {
      setIsProcessingPayment(true);
      showToast("Preparing secure transaction checkout gateway...");
      
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        showToast("Error loading Razorpay checkout library. Please check your connectivity.");
        setIsProcessingPayment(false);
        return;
      }

      // Create Razorpay Order via secure Express backend
      const response = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: chosenAmount,
          receipt: `rec_${item.code}_${Date.now()}`
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Failed standard key validation on gateway order creation");
      }

      const orderData = await response.json();
      const { keyId, orderId } = orderData;

      const options = {
        key: keyId,
        amount: orderData.amount, // Paise
        currency: orderData.currency,
        name: "Extreme Travel Co.",
        description: `Stays Reservation Booking Code: ${item.code}`,
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=120",
        order_id: orderId,
        handler: function (paymentResponse: any) {
          setSuccessfulBooking({
            id: `EXT-${Math.floor(100000 + Math.random() * 900000)}`,
            stayCode: item.code,
            description: item.description,
            amountPaid: chosenAmount,
            transactionId: paymentResponse.razorpay_payment_id || `pay_${Date.now()}`,
            checkIn: checkInDate,
            checkOut: checkOutDate
          });
          setActiveBookingStay(null);
          showToast("Payment status: SUCCESS! Voucher confirmed.");
        },
        prefill: {
          name: "Guest Explorer",
          email: "shalyagaonkar@gmail.com",
          contact: "+919606001790"
        },
        theme: {
          color: "#2563eb"
        },
        modal: {
          ondismiss: function() {
            setIsProcessingPayment(false);
            showToast("Transaction dismissed by explorer.");
          }
        }
      };

      const rzpObj = new (window as any).Razorpay(options);
      rzpObj.open();
    } catch (err: any) {
      console.error(err);
      showToast(`Gateway error: ${err.message || "Unable to initiate payment container"}`);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  // Handle Book Now & View Details triggers
  const triggerWhatsAppDispatch = (code: string) => {
    const targetBudget = filterMode === 'BUDGET' ? budgetSlider : '3500';
    const message = `Hello Extreme Travel, I want details and booking for Hotel Code: [${code}] in Chikmagalur. My budget is ₹[${targetBudget}].`;
    const finalUrl = `https://wa.me/919606001790?text=${encodeURIComponent(message)}`;
    window.open(finalUrl, '_blank', 'noopener,noreferrer');
  };

  const handleToggleSave = (code: string) => {
    if (savedCodes.includes(code)) {
      setSavedCodes(prev => prev.filter(c => c !== code));
      showToast(`Removed Stay Code [${code}] from wishlist.`);
    } else {
      setSavedCodes(prev => [...prev, code]);
      showToast(`Added Stay Code [${code}] to your premium wishlist!`);
    }
  };

  return (
    <div id="applet-viewport" className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
      isDarkMode ? 'bg-[#030712] text-zinc-100' : 'bg-zinc-50 text-zinc-900'
    } relative overflow-x-hidden pb-16`}>

      {/* AMBIENT SHADOW GLOWS */}
      <div className="absolute top-0 left-0 w-full h-[800px] overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full blur-[160px] opacity-25 dark:opacity-15 bg-blue-600/30" />
        <div className="absolute top-[400px] right-5 w-[400px] h-[400px] rounded-full blur-[140px] opacity-20 dark:opacity-10 bg-indigo-500/20" />
      </div>

      {/* FIXED PREMIUM HEADER */}
      <header className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-all duration-300 ${
        isDarkMode ? 'bg-[#030712]/80 border-zinc-900' : 'bg-white/85 border-zinc-200 shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Brand Logo - EXACT same layout as screenshot */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentScreen('EXPLORE')}>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/10">
              <svg className="w-5.2 h-5.2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-extrabold tracking-wider text-xs sm:text-sm uppercase text-white dark:text-zinc-100">
                  EXTREME
                </span>
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded tracking-wide bg-blue-600/15 text-blue-400 border border-blue-500/10 uppercase">
                  TRAVEL
                </span>
              </div>
              <p className="font-mono text-[7px] tracking-widest text-[#94a3b8] uppercase mt-0.5">Explore • Stay • Travel</p>
            </div>
          </div>

          {/* Nav Links shown on desktop header */}
          <nav className="hidden lg:flex items-center gap-8 text-xxs font-mono uppercase tracking-wider text-zinc-400">
            <button onClick={() => setCurrentScreen('EXPLORE')} className={`hover:text-blue-500 transition-colors ${currentScreen === 'EXPLORE' ? 'text-blue-400 font-extrabold' : ''}`}>Home</button>
            <button onClick={() => { setCurrentScreen('CHIKMAGALUR_MAIN') }} className={`hover:text-blue-500 transition-colors ${currentScreen === 'CHIKMAGALUR_MAIN' ? 'text-blue-400 font-extrabold' : ''}`}>Packages</button>
            <button onClick={() => { setCurrentScreen('CHIKMAGALUR_MAIN'); setSelectedCategory('ROOM'); }} className="hover:text-blue-500 transition-colors">Stays</button>
            <span className="opacity-40">Travel Services</span>
            <span className="opacity-40">Contact</span>
          </nav>

          {/* Quick Support & Theme Toggles */}
          <div className="flex items-center gap-4">
            
            {/* Dark & Light color picker switcher */}
            <button
              id="theme-switch"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-xl border transition-all duration-200 active:scale-95 cursor-pointer ${
                isDarkMode ? 'bg-zinc-900 border-zinc-800 text-yellow-400 hover:bg-zinc-800' : 'bg-white border-zinc-200 text-zinc-800 hover:bg-zinc-100'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </header>

      {/* FLOATING SYSTEM TOAST */}
      <AnimatePresence>
        {toastText && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] w-full max-w-sm px-4"
          >
            <div className="bg-zinc-900 border border-zinc-800 text-blue-400 rounded-xl p-3.5 shadow-2xl backdrop-blur flex items-center gap-3 text-xs font-semibold">
              <span className="text-emerald-400">⚡</span>
              <span>{toastText}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 relative z-10">

        {/* ======================================= */}
        {/*   PAGE 1: EXPLORE DASHBOARD (Left Half) */}
        {/* ======================================= */}
        {currentScreen === 'EXPLORE' && (
          <div className="space-y-16">
            
            {/* HERO MODULE WITH THE REAL SEARCH BOX LAYOUT */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-800/40">
              
              {/* Background Cover Image with Majestic Peak Theme */}
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&auto=format&fit=crop&q=80" 
                  alt="Chikmagalur mountain peak explorer" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-[0.35]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent" />
              </div>

              {/* Inside Hero space */}
              <div className="relative p-6 sm:p-12 lg:p-20 flex flex-col justify-between min-h-[500px] sm:min-h-[540px] text-white">
                
                {/* Branding flag */}
                <div className="inline-flex items-center gap-2 bg-blue-600/25 border border-blue-400/30 px-3.5 py-1.5 rounded-full w-fit">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                  <span className="font-mono text-[9px] font-extrabold tracking-widest text-blue-300 uppercase">PREMIUM WILDERNESS EXPLORATION</span>
                </div>

                {/* Tagline header */}
                <div className="space-y-4 max-w-3xl my-6">
                  <h1 className="text-4xl sm:text-6xl font-black tracking-tight uppercase leading-none">
                    Explore <span className="text-blue-500">•</span> Stay <span className="text-blue-500">•</span> Travel
                  </h1>
                  <p className="text-zinc-300 text-xs sm:text-sm max-w-xl font-light leading-relaxed">
                    Find the perfect stays and travel experiences. Discover gorgeous mountain peaks, waterfall routes, and private coffee plantation gardens suited for your extreme custom travel budgets.
                  </p>
                </div>

                {/* SEARCH PANEL GRID - EXACTLY PARALLEL TO THE SCREENSHOT */}
                <div className="bg-zinc-950/85 backdrop-blur-md rounded-2xl p-5 border border-zinc-850 shadow-xl max-w-5xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    
                    {/* Destination input card */}
                    <div className="space-y-1 text-left">
                      <label className="block font-mono text-[9px] uppercase text-zinc-400 tracking-wider">Destination</label>
                      <div className="relative flex items-center">
                        <input
                          type="text"
                          value={searchDestination}
                          onChange={(e) => setSearchDestination(e.target.value)}
                          placeholder="Where to?"
                          className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded-lg py-2.5 pl-3 pr-8 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <MapPin className="w-3.5 h-3.5 text-zinc-500 absolute right-3" />
                      </div>
                    </div>

                    {/* Check-In input card */}
                    <div className="space-y-1 text-left">
                      <label className="block font-mono text-[9px] uppercase text-zinc-400 tracking-wider">Check-in</label>
                      <div className="relative flex items-center">
                        <input
                          type="text"
                          value={checkInDate}
                          onChange={(e) => setCheckInDate(e.target.value)}
                          placeholder="Select Date"
                          className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded-lg py-2.5 pl-3 pr-8 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <Calendar className="w-3.5 h-3.5 text-zinc-500 absolute right-3" />
                      </div>
                    </div>

                    {/* Check-Out input card */}
                    <div className="space-y-1 text-left">
                      <label className="block font-mono text-[9px] uppercase text-zinc-400 tracking-wider">Check-out</label>
                      <div className="relative flex items-center">
                        <input
                          type="text"
                          value={checkOutDate}
                          onChange={(e) => setCheckOutDate(e.target.value)}
                          placeholder="Select Date"
                          className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded-lg py-2.5 pl-3 pr-8 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <Calendar className="w-3.5 h-3.5 text-zinc-500 absolute right-3" />
                      </div>
                    </div>

                    {/* Guests selector input */}
                    <div className="space-y-1 text-left">
                      <label className="block font-mono text-[9px] uppercase text-zinc-400 tracking-wider">Guests</label>
                      <div className="relative">
                        <div className="flex bg-zinc-900 border border-zinc-800 text-xs rounded-lg py-2.5 pl-3 pr-8 items-center justify-between">
                          <input
                            type="text" 
                            className="bg-transparent w-full focus:outline-none" 
                            value={guestsCount}
                            onChange={(e) => setGuestsCount(e.target.value)}
                          />
                          <Users className="w-3.5 h-3.5 text-zinc-500 absolute right-3" />
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Search submission cta button */}
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between border-t border-zinc-800/60 pt-4 gap-4">
                    <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-400">
                      <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Best Price Guarantee</span>
                      <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-blue-400" /> Easy Booking</span>
                      <span className="flex items-center gap-1.5"><HelpCircle className="w-3.5 h-3.5 text-blue-400" /> 24/7 Support</span>
                    </div>

                    {/* Click opens the Chikmagalur selector page */}
                    <button
                      onClick={() => {
                        showToast(`Initiating stay coordinates for ${searchDestination}`);
                        setCurrentScreen('CHIKMAGALUR_MAIN');
                      }}
                      className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all text-white text-xxs font-mono uppercase px-6 py-3 rounded-xl flex items-center justify-center gap-2 font-black tracking-widest cursor-pointer shadow-md shadow-blue-500/10"
                    >
                      <Search className="w-3.5 h-3.5 text-black stroke-[3]" />
                      <span>Search Stays</span>
                    </button>
                  </div>

                </div>

              </div>

            </div>

            {/* CATEGORIES SECTION - "Explore by Categories" */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">Explore by Categories</h2>
                  <p className="text-xxs font-mono text-zinc-500 uppercase tracking-widest mt-0.5">Choose what excites you the most</p>
                </div>
                <button 
                  onClick={() => {
                    setCurrentScreen('CHIKMAGALUR_MAIN');
                  }} 
                  className="px-3.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 text-xxs font-mono uppercase tracking-wider text-zinc-300 hover:text-white hover:border-zinc-700 transition"
                >
                  View All
                </button>
              </div>

              {/* Grid cards for Categories matches the left part of screenshot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Resorts Category Card */}
                <div 
                  onClick={() => {
                    setSelectedCategory('RESORT');
                    setCurrentScreen('CHIKMAGALUR_MAIN');
                  }}
                  className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-lg border border-zinc-805/40 hover:border-zinc-700 transition-all duration-300"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&auto=format&fit=crop&q=80" 
                    alt="Resorts" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/25 to-transparent" />
                  
                  {/* Floating badge inside card */}
                  <div className="absolute bottom-4 left-4 space-y-1 z-10">
                    <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-xs">🏕</div>
                    <h3 className="font-bold text-xs uppercase tracking-tight text-white">Resorts</h3>
                    <p className="text-[10px] text-zinc-400">Luxurious stays</p>
                  </div>
                </div>

                {/* Rooms Category Card */}
                <div 
                  onClick={() => {
                    setSelectedCategory('ROOM');
                    setCurrentScreen('CHIKMAGALUR_MAIN');
                  }}
                  className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-lg border border-zinc-805/40 hover:border-zinc-700 transition-all duration-300"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80" 
                    alt="Rooms" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/25 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 space-y-1 z-10">
                    <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-xs">🏨</div>
                    <h3 className="font-bold text-xs uppercase tracking-tight text-white">Rooms</h3>
                    <p className="text-[10px] text-zinc-400">Comfortable rooms</p>
                  </div>
                </div>

                {/* Hill Packages */}
                <div 
                  onClick={() => {
                    showToast("Opening Hill Packages...");
                    setCurrentScreen('CHIKMAGALUR_MAIN');
                  }}
                  className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-lg border border-zinc-805/40 hover:border-zinc-700 transition-all duration-300"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=600&auto=format&fit=crop&q=80" 
                    alt="Hill Packages" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/25 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 space-y-1 z-10">
                    <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-xs">⛰️</div>
                    <h3 className="font-bold text-xs uppercase tracking-tight text-white">Hill Packages</h3>
                    <p className="text-[10px] text-zinc-400">Amazing experiences</p>
                  </div>
                </div>

                {/* Travel Services */}
                <div 
                  onClick={() => {
                    showToast("Our customized travel transport fleet options.");
                  }}
                  className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-lg border border-zinc-805/40 hover:border-zinc-700 transition-all duration-300"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=600&auto=format&fit=crop&q=80" 
                    alt="Travel Services" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/25 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 space-y-1 z-10">
                    <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-xs">🚘</div>
                    <h3 className="font-bold text-xs uppercase tracking-tight text-white">Travel Services</h3>
                    <p className="text-[10px] text-zinc-400">Safe & reliable travel</p>
                  </div>
                </div>

              </div>
            </div>

            {/* LIVE SYSTEM STATS */}
            <div className={`p-8 rounded-2xl border ${
              isDarkMode ? 'bg-zinc-950/50 border-zinc-900 text-zinc-400' : 'bg-white/90 border-zinc-200 shadow-sm text-zinc-700'
            } grid grid-cols-2 md:grid-cols-4 gap-6 text-center`}>
              <div className="space-y-1">
                <p className="text-3xl font-black text-blue-500">500+</p>
                <p className="text-xxs uppercase tracking-wider font-mono text-zinc-500">Stays & Resorts</p>
              </div>
              <div className="space-y-1 border-l border-zinc-850">
                <p className="text-3xl font-black text-blue-500">100+</p>
                <p className="text-xxs uppercase tracking-wider font-mono text-zinc-500">Travel Packages</p>
              </div>
              <div className="space-y-1 border-l border-zinc-850">
                <p className="text-3xl font-black text-blue-500">50K+</p>
                <p className="text-xxs uppercase tracking-wider font-mono text-zinc-500">Happy Travelers</p>
              </div>
              <div className="space-y-1 border-l border-zinc-850">
                <p className="text-3xl font-black text-blue-500">24/7</p>
                <p className="text-xxs uppercase tracking-wider font-mono text-zinc-500">Customer Support</p>
              </div>
            </div>

          </div>
        )}


        {/* ======================================= */}
        {/*   PAGE 2: CHIKMAGALUR MAIN (Top Right)  */}
        {/* ======================================= */}
        {currentScreen === 'CHIKMAGALUR_MAIN' && (
          <div className="space-y-10 animate-fade-in max-w-5xl mx-auto">
            
            {/* Breadcrumb matching layout */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-5 leading-none">
              <div className="flex items-center gap-2 text-xxs font-mono text-zinc-500 uppercase">
                <button onClick={() => setCurrentScreen('EXPLORE')} className="hover:text-white transition">Home</button>
                <span>&gt;</span>
                <span className="text-blue-500">Chikmagalur</span>
              </div>
              
              {/* Back CTA */}
              <button
                onClick={() => setCurrentScreen('EXPLORE')}
                className="inline-flex items-center gap-1.5 text-xxs font-mono uppercase text-zinc-400 hover:text-white transition"
              >
                <ArrowLeft className="w-3 h-3 text-blue-500" />
                <span>Return Back</span>
              </button>
            </div>

            {/* Title with reload indicator matches top-right layout */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                  Chikmagalur
                </h1>
                
                {/* Custom reload circle icon matching screenshot */}
                <div onClick={() => showToast("Updating local plantation ledgers...")} className="w-6 h-6 rounded-full border border-zinc-800 flex items-center justify-center cursor-pointer text-zinc-400 hover:text-white hover:border-zinc-700 transition">
                  <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H19" />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-zinc-400 font-light">Choose what you want to book</p>
            </div>

            {/* TWO LARGE GORGEOUS CARDS: 🏨 Room Booking VS 🏕 Resort Booking */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              
              {/* Card 1: Room Booking */}
              <motion.div
                whileHover={{ y: -6, scale: 1.005 }}
                onClick={() => {
                  setSelectedCategory('ROOM');
                  setCurrentScreen('CHIK_STAYS');
                }}
                className="group relative rounded-2xl overflow-hidden border border-zinc-900 bg-zinc-950 cursor-pointer shadow-xl min-h-[360px] flex flex-col justify-end p-8"
              >
                {/* Background hotel room image overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80"
                    alt="Comfortable rooms"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104 filter brightness-[0.4]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
                </div>

                {/* Left Floating blue card badge icon */}
                <div className="absolute top-6 left-6 w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg pointer-events-none z-10 text-white">
                  <svg className="w-5.5 h-5.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>

                {/* Copy blocks */}
                <div className="relative z-10 space-y-3 text-left">
                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">Room Booking</h3>
                  <p className="text-xs text-zinc-350 max-w-sm font-light leading-relaxed">
                    Comfortable rooms for a relaxing stay. Includes coffee garden sights and warm Malnad kitchens.
                  </p>
                  
                  {/* Explore button pill style matches bottom */}
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition-colors text-white font-mono text-xxs font-bold uppercase tracking-widest px-5 py-2.5 rounded-full">
                      <span>Explore</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Resort Booking */}
              <motion.div
                whileHover={{ y: -6, scale: 1.005 }}
                onClick={() => {
                  setSelectedCategory('RESORT');
                  setCurrentScreen('CHIK_STAYS');
                }}
                className="group relative rounded-2xl overflow-hidden border border-zinc-900 bg-zinc-950 cursor-pointer shadow-xl min-h-[360px] flex flex-col justify-end p-8"
              >
                {/* Background resort image overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80"
                    alt="Luxury Resorts"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104 filter brightness-[0.4]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
                </div>

                {/* Left Floating blue palm tree / resort symbol badge */}
                <div className="absolute top-6 left-6 w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg pointer-events-none z-10 text-white">
                  <svg className="w-5.5 h-5.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                  </svg>
                </div>

                {/* Copy blocks */}
                <div className="relative z-10 space-y-3 text-left">
                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">Resort Booking</h3>
                  <p className="text-xs text-zinc-350 max-w-sm font-light leading-relaxed">
                    Luxury resorts for a perfect getaway. Premium private villas featuring infinity therapy pools.
                  </p>
                  
                  {/* Explore button pill style matches bottom */}
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition-colors text-white font-mono text-xxs font-bold uppercase tracking-widest px-5 py-2.5 rounded-full">
                      <span>Explore</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Hidden items disclaimer info strip */}
            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-900 text-center text-xxs font-mono text-zinc-500 uppercase tracking-wider">
              🌿 ALL COFFEE STAYS AND TRAVEL PACKAGES OUTSIDE OF ROOMS & RESORTS ARE SYSTEMATICALLY SECURED UPON REQUEST
            </div>

          </div>
        )}


        {/* ======================================= */}
        {/*   PAGE 3: THE CHOOSE YOUR BUDGET VIEW   */}
        {/* ======================================= */}
        {currentScreen === 'CH_STAYS' || currentScreen === 'CHIK_STAYS' && (
          <div className="space-y-8 animate-fade-in max-w-6xl mx-auto">
            
            {/* Extended Breadcrumb path to Stays */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-900 leading-none">
              <div className="flex items-center gap-2 text-xxs font-mono text-zinc-500 uppercase">
                <button onClick={() => setCurrentScreen('EXPLORE')} className="hover:text-white transition">Home</button>
                <span>&gt;</span>
                <button onClick={() => setCurrentScreen('CHIKMAGALUR_MAIN')} className="hover:text-white transition">Chikmagalur</button>
                <span>&gt;</span>
                <span className="text-blue-500">Stays</span>
              </div>

              {/* Navigation backward */}
              <button
                onClick={() => setCurrentScreen('CHIKMAGALUR_MAIN')}
                className="inline-flex items-center gap-1.5 text-xxs font-mono uppercase text-zinc-400 hover:text-white transition h-fit active:scale-95"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-blue-500" />
                <span>Change Category</span>
              </button>
            </div>

            {/* PAGE TITLE */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                Choose Your Budget
              </h1>
              <p className="text-xs text-zinc-400 font-light">Find stays within your budget</p>
            </div>

            {/* DYNAMIC INTERACTIVE RANGE BAR - MATCHES THE SCREENSHOT SLIDER LAYOUT EXACTLY */}
            <div className={`p-6 rounded-2xl border ${
              isDarkMode ? 'bg-zinc-950 border-zinc-900 shadow-2xl' : 'bg-white border-zinc-200 shadow-md'
            } space-y-6`}>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                {/* Dynamically sliding point indicators */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xxs font-mono text-zinc-500 uppercase">SELECTED MAX LIMIT:</span>
                    <span className="text-blue-400 font-black font-mono text-sm bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/20">
                      ₹{budgetSlider.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-500 font-light">Dynamically isolating matches between ₹500 and ₹8,000</p>
                </div>

                {/* Filter and see-all togglers */}
                <div className="flex items-center gap-2">
                  <div className="bg-zinc-900/40 p-1 rounded-xl border border-zinc-800 flex items-center">
                    
                    {/* Budget filter indicator matches screenshot icon dropdown */}
                    <button
                      onClick={() => setFilterMode('BUDGET')}
                      className={`px-3 py-1.5 rounded-lg text-xxs font-bold uppercase transition-all flex items-center gap-1 p-1 ${
                        filterMode === 'BUDGET'
                          ? 'bg-blue-600 text-white font-black'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Sliders className="w-3 h-3" />
                      <span>Budget Filter</span>
                    </button>

                    <button
                      onClick={() => setFilterMode('SEE_ALL')}
                      className={`px-3 py-1.5 rounded-lg text-xxs font-bold uppercase transition-all ${
                        filterMode === 'SEE_ALL'
                          ? 'bg-blue-600 text-white font-black'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      See All
                    </button>

                  </div>
                </div>

              </div>

              {/* SLIDER CONTROLLER - STYLED SAME TO SAME */}
              {filterMode === 'BUDGET' ? (
                <div className="space-y-2 pt-2">
                  <div className="relative flex items-center pr-3">
                    
                    {/* Selected progress rail track */}
                    <input
                      type="range"
                      min={500}
                      max={8000}
                      step={100}
                      value={budgetSlider}
                      onChange={(e) => setBudgetSlider(Number(e.target.value))}
                      className="w-full h-1.5 rounded-lg cursor-pointer bg-zinc-850 accent-blue-500 focus:outline-none"
                    />
                    
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 pt-1">
                    <span className="font-extrabold text-blue-500">₹500</span>
                    <span className="text-zinc-500">Selected Threshold Pool</span>
                    <span className="text-zinc-400">₹8,000</span>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 bg-blue-600/5 rounded-xl border border-blue-500/10 text-xxs font-mono text-blue-300">
                  ⚡ SHOWING ALL STAYS (CHIK001 — CHIK005) DISCONNECTED FROM DEFAULTS
                </div>
              )}

              {/* Dynamic search inside staying codes */}
              <div className="pt-4 border-t border-zinc-900/60 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="relative w-full max-w-xs">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by stayed codes e.g CHIK001..."
                    className="w-full bg-zinc-900 border border-zinc-805 text-xxs rounded-lg py-2 pl-8 pr-3 text-white focus:outline-none"
                  />
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
                </div>

                <div className="text-xxs font-mono text-zinc-500">
                  MATCHING CHIK CODES: <span className="text-blue-400 font-extrabold">{filteredStays.length}</span> / {activeStaysList.length} PROFILES
                </div>
              </div>

            </div>

            {/* RESULTS BENTO GRID LISTING */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
              
              {filteredStays.length > 0 ? (
                filteredStays.map((item) => (
                  <div
                    key={`${item.type}-${item.code}`}
                    className={`group rounded-2xl border overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between ${
                      isDarkMode 
                        ? 'bg-zinc-950 border-zinc-900 hover:border-blue-500/30' 
                        : 'bg-white border-zinc-200 hover:border-blue-500/30 shadow-sm'
                    }`}
                  >
                    
                    {/* Visual Card Image Banner */}
                    <div className="relative h-48 overflow-hidden bg-zinc-900">
                      
                      <img
                        src={item.image}
                        alt={`Extreme staying code ${item.code}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103 filter brightness-95"
                      />
                      
                      {/* Dark ambient fade gradients */}
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />

                      {/* Hotel/Resort Code Title top-left OVERLAY - STRICTLY ANONYMOUS */}
                      <div className="absolute top-4 left-4 z-10">
                        <span className="font-mono font-black text-xs sm:text-sm tracking-wider text-white bg-zinc-950/90 py-1 px-3 rounded-lg border border-zinc-850">
                          {item.code}
                        </span>
                      </div>

                      {/* Favorite save Heart icon top-right matches image */}
                      <button
                        onClick={() => handleToggleSave(item.code)}
                        className={`absolute top-4 right-4 z-20 p-2.5 rounded-full backdrop-blur-md transition-all active:scale-95 ${
                          savedCodes.includes(item.code)
                            ? 'bg-red-500 text-white'
                            : 'bg-zinc-950/70 text-zinc-300 hover:text-white'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${savedCodes.includes(item.code) ? 'fill-current' : ''}`} />
                      </button>

                      {/* Overlap Rating pill bottom-left matches ★ 4.3 (120) EXACTLY */}
                      <div className="absolute bottom-4 left-4 text-xxs font-mono bg-zinc-950/75 p-1 px-2.5 rounded-full border border-zinc-850 backdrop-blur-md flex items-center gap-1 z-10 text-white">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <span className="font-bold">{item.rating}</span>
                        <span className="text-zinc-400">({item.reviewsCount})</span>
                      </div>

                    </div>

                    {/* Stay Specifications inside and bottom buttons */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-3 text-left">
                        {/* Short descriptions */}
                        <p className={`text-xs font-light leading-relaxed min-h-[40px] ${
                          isDarkMode ? 'text-zinc-350' : 'text-zinc-650'
                        }`}>
                          {item.description}
                        </p>

                        {/* Standard amenities list rows with Wifi, Parking, Food, Pool */}
                        <div className="grid grid-cols-4 gap-2 pt-2 border-t border-zinc-850/60 pb-2.5 text-center">
                          <div className="space-y-0.5 pointer-events-none">
                            <p className="text-xs">📶</p>
                            <p className="text-[9px] font-mono text-zinc-500 uppercase">WiFi</p>
                          </div>
                          <div className="space-y-0.5 pointer-events-none">
                            <p className="text-xs">🚗</p>
                            <p className="text-[9px] font-mono text-zinc-500 uppercase">Parking</p>
                          </div>
                          <div className="space-y-0.5 pointer-events-none">
                            <p className="text-xs">🍲</p>
                            <p className="text-[9px] font-mono text-zinc-500 uppercase">Food</p>
                          </div>
                          <div className="space-y-0.5 pointer-events-none">
                            <p className="text-xs">🏊‍♀️</p>
                            <p className="text-[9px] font-mono text-zinc-500 uppercase">Pool</p>
                          </div>
                        </div>
                      </div>

                      {/* Pricing block and WhatsApp redirects */}
                      <div className="space-y-3 pt-3 border-t border-zinc-900/60">
                        
                        <div className="flex items-center justify-between">
                          <div className="text-left leading-none">
                            <span className="text-[9px] font-mono uppercase text-zinc-500">Tier range / night</span>
                            <p className="text-xs font-black text-white dark:text-zinc-200 mt-0.5">
                              ₹{item.minBudget} – ₹{item.maxBudget}
                            </p>
                          </div>
                          <span className="font-mono text-[9px] text-[#22c55e] font-extrabold uppercase">Instant Gate</span>
                        </div>

                        {/* Action Buttons: WhatsApp vs Instant Booking Pay */}
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => triggerWhatsAppDispatch(item.code)}
                            className="bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 text-zinc-350 font-extrabold font-mono text-[10px] tracking-wide py-3 px-2 rounded-xl uppercase transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                            title="Direct Enquire on WhatsApp"
                          >
                            <svg className="w-3.5 h-3.5 fill-current text-green-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
                            </svg>
                            <span>WhatsApp</span>
                          </button>
                          
                          <button
                            onClick={() => {
                              setSelectedBudgetTier(item.minBudget);
                              setActiveBookingStay(item);
                            }}
                            className="bg-blue-600 hover:bg-blue-500 text-white font-extrabold font-mono text-[10px] tracking-wide py-3 px-2 rounded-xl uppercase transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95 shadow-md shadow-blue-500/10"
                            title="Interactive Stay Pay Booking"
                          >
                            <span>⚡ Pay Now</span>
                          </button>
                        </div>

                      </div>

                    </div>

                  </div>
                ))
              ) : (
                <div className="col-span-full p-12 text-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/40 space-y-4">
                  <p className="text-3xl">☕</p>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-400">Empty Budget Pool</h4>
                  <p className="text-xxs text-zinc-500 max-w-sm mx-auto leading-relaxed">
                    There are no staying vouchers matching your budget target point under <strong>₹{budgetSlider.toLocaleString()}</strong>. Standardize your pricing range or switch to <strong>See All</strong> mode.
                  </p>
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => setFilterMode('SEE_ALL')}
                      className="bg-blue-600 hover:bg-blue-700 font-mono text-xxs px-4 py-2 rounded-lg text-white font-bold"
                    >
                      Disable Budget Restrictions
                    </button>
                    <button
                      onClick={() => { setBudgetSlider(4000); setFilterMode('BUDGET'); }}
                      className="bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 font-mono text-xxs px-4 py-2 rounded-lg text-zinc-350"
                    >
                      Reset to ₹4,000
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

      </main>

      {/* DETAILED GUARANTEES ACCENTS BOTTOM STRIP */}
      <section className={`py-8 px-6 border-t mt-16 ${
        isDarkMode ? 'bg-[#02050e] border-zinc-900 text-zinc-400' : 'bg-zinc-100 border-zinc-200 text-zinc-600'
      }`}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center justify-center space-y-2">
            <ShieldCheck className="w-5 h-5 text-blue-500" />
            <h5 className="font-extrabold text-[10px] uppercase font-mono tracking-wider">Best Price Guarantee</h5>
            <p className="text-[9px] text-zinc-500 leading-none">Regulated direct standard stays</p>
          </div>
          <div className="flex flex-col items-center justify-center space-y-2">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            <h5 className="font-extrabold text-[10px] uppercase font-mono tracking-wider">Easy & Fast Booking</h5>
            <p className="text-[9px] text-zinc-500 leading-none">Instant WhatsApp dispatch</p>
          </div>
          <div className="flex flex-col items-center justify-center space-y-2">
            <svg className="w-5 h-5 text-blue-500 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
            <h5 className="font-extrabold text-[10px] uppercase font-mono tracking-wider">Safe & Secure Payments</h5>
            <p className="text-[9px] text-zinc-500 leading-none">Direct payments to agent guides</p>
          </div>
          <div className="flex flex-col items-center justify-center space-y-2">
            <Phone className="w-5 h-5 text-blue-500" />
            <h5 className="font-extrabold text-[10px] uppercase font-mono tracking-wider">24/7 Customer Support</h5>
            <p className="text-[9px] text-zinc-500 leading-none">Live helpline at +91 9606001790</p>
          </div>
        </div>
      </section>

      {/* DETAILED PREMIUM ROOT FOOTER */}
      <footer className={`py-12 border-t text-center text-[10.5px] font-mono tracking-wide ${
        isDarkMode ? 'bg-[#030712] border-zinc-900 text-zinc-500' : 'bg-zinc-50 border-zinc-250 text-zinc-600'
      }`}>
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <div className="flex justify-center items-center gap-2">
            <Compass className="w-4 h-4 text-blue-500 stroke-[3]" />
            <p className="font-extrabold uppercase tracking-[0.2em] text-[#cbd5e1] dark:text-zinc-300">Extreme Travel Ledger</p>
          </div>
          <p className="text-[9px] uppercase max-w-lg mx-auto leading-relaxed text-zinc-500">
            Securely serving verified tea & coffee estate cabins, homestays, and dynamic mountain wellness pools based on extreme western ghat budget points. 
          </p>
          <div className="flex justify-center gap-4 text-[9px] uppercase dark:text-zinc-600 text-zinc-500 pt-2 font-bold">
            <span>© 2026 Extreme Travel Co.</span>
            <span>•</span>
            <span className="text-blue-500">Direct Gateway: 9606001790</span>
          </div>
        </div>
      </footer>

      {/* MODAL 1: INTERACTIVE STAY BOOKING & BILLING PORTAL */}
      <AnimatePresence>
        {activeBookingStay && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Dark glass cover backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveBookingStay(null)}
              className="absolute inset-0 bg-[#030712]/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className={`relative w-full max-w-lg overflow-hidden rounded-3xl border shadow-2xl z-10 ${
                isDarkMode ? 'bg-zinc-950 border-zinc-850 text-white' : 'bg-white border-zinc-200 text-zinc-900'
              }`}
            >
              {/* Header Visual Cover banner */}
              <div className="relative h-36 overflow-hidden">
                <img 
                  src={activeBookingStay.image} 
                  alt={activeBookingStay.code} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-[0.4]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                
                {/* Close Button */}
                <button 
                  onClick={() => setActiveBookingStay(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-950/60 border border-zinc-850 text-zinc-300 hover:text-white flex items-center justify-center backdrop-blur-md cursor-pointer transition"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-4 left-6 text-left">
                  <span className="font-mono text-[9px] bg-blue-600/30 text-blue-400 font-extrabold px-2 py-0.5 border border-blue-500/20 rounded uppercase tracking-widest leading-none">
                    Instant Gateway Checkout
                  </span>
                  <h3 className="text-lg font-black uppercase text-white mt-1.5 font-mono">
                    Code: {activeBookingStay.code}
                  </h3>
                </div>
              </div>

              {/* Form parameters */}
              <div className="p-6 space-y-5">
                
                <p className={`text-xs font-light leading-relaxed text-left ${
                  isDarkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}>
                  {activeBookingStay.description}
                </p>

                {/* Date Ranges and Guest Selector Fields */}
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-zinc-500">Check-In Date</label>
                    <input 
                      type="text" 
                      value={checkInDate} 
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 text-xs px-3 py-2 rounded-lg text-zinc-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-zinc-500">Check-Out Date</label>
                    <input 
                      type="text" 
                      value={checkOutDate} 
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 text-xs px-3 py-2 rounded-lg text-zinc-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] uppercase font-mono text-zinc-500">Guests & Room Configurations</label>
                  <input 
                    type="text" 
                    value={guestsCount} 
                    onChange={(e) => setGuestsCount(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs px-3 py-2 rounded-lg text-zinc-350 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Dynamic Price Tier Selection */}
                <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-850 text-left space-y-3">
                  <div className="flex justify-between items-center leading-none">
                    <span className="text-[10px] uppercase font-mono text-zinc-400">Selected Segment Rate</span>
                    <span className="text-sm font-black text-blue-400 font-mono">₹{selectedBudgetTier} INR</span>
                  </div>

                  <input 
                    type="range"
                    min={activeBookingStay.minBudget}
                    max={activeBookingStay.maxBudget}
                    step={100}
                    value={selectedBudgetTier}
                    onChange={(e) => setSelectedBudgetTier(Number(e.target.value))}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />

                  <div className="flex justify-between text-[8px] font-mono text-zinc-500 uppercase tracking-wider">
                    <span>Min Rate: ₹{activeBookingStay.minBudget}</span>
                    <span>Standard Options Slider</span>
                    <span>Max Rate: ₹{activeBookingStay.maxBudget}</span>
                  </div>
                </div>

                {/* DIRECT RAZORPAY PAYMENT CONTROLS */}
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-850 text-left space-y-3.5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center text-xs shrink-0 font-mono">
                        🛡️
                      </div>
                      <p className="text-[10px] font-mono text-zinc-400 leading-normal uppercase tracking-wide">
                        Secure transaction gateway supports UPI / Cards / Netbanking / GPay. The popup is secured by 256-bit SSL encryption.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRazorpayPayment(activeBookingStay, selectedBudgetTier)}
                    disabled={isProcessingPayment}
                    className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 text-white py-3.5 rounded-xl text-xxs font-mono uppercase font-bold tracking-widest flex items-center justify-center gap-2.5 transition active:scale-[0.99] cursor-pointer shadow-lg shadow-blue-500/10"
                  >
                    {isProcessingPayment ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Verifying Gate Container...</span>
                      </>
                    ) : (
                      <>
                        <span>⚡ Pay ₹{selectedBudgetTier.toLocaleString()} via Razorpay</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Alternative Enquiry WhatsApp Link */}
                <div className="space-y-2 pt-2">
                  <div className="relative py-2 text-center pointer-events-none">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-850"></div></div>
                    <span className="relative bg-zinc-950 px-3 font-mono text-[9px] text-zinc-500 uppercase">Or alternative Enquiry</span>
                  </div>

                  <button
                    onClick={() => triggerWhatsAppDispatch(activeBookingStay.code)}
                    disabled={isProcessingPayment}
                    className="w-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 py-3 rounded-xl text-xxs font-mono uppercase font-semibold tracking-wider flex items-center justify-center gap-2 transition active:scale-[0.99] cursor-pointer"
                  >
                    <svg className="w-4 h-4 fill-current text-green-500" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
                    </svg>
                    <span>Proceed Booking on WhatsApp</span>
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: HIGH CONTRAST TRANSACTION SUCCESS RECEIPT */}
      <AnimatePresence>
        {successfulBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSuccessfulBooking(null)}
              className="absolute inset-0 bg-[#030712]/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md overflow-hidden bg-zinc-950 border border-zinc-850 rounded-3xl p-6 text-white text-center shadow-2xl z-10 space-y-6"
            >
              {/* Massive Success tick animation icon */}
              <div className="flex flex-col items-center justify-center space-y-3 pt-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center text-emerald-400">
                  <svg className="w-8 h-8 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-xl font-black uppercase tracking-wider text-emerald-400">Transaction Confirmed</h2>
                <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest leading-none">
                  Payment Status: verified_ok
                </p>
              </div>

              {/* Receipt specifications card */}
              <div className="rounded-2xl bg-zinc-900 border border-zinc-850 p-4 text-left divide-y divide-zinc-800 space-y-3.5 text-xs font-mono">
                
                <div className="flex justify-between items-center pb-2 pt-1 leading-none">
                  <span className="text-zinc-500 uppercase">Booking ID</span>
                  <span className="text-white font-extrabold">{successfulBooking.id}</span>
                </div>

                <div className="flex justify-between items-center py-2.5 leading-none">
                  <span className="text-zinc-500 uppercase">Room/Resort Code</span>
                  <span className="text-blue-400 font-extrabold">{successfulBooking.stayCode}</span>
                </div>

                <div className="flex justify-between items-center py-2.5 leading-none">
                  <span className="text-zinc-500 uppercase">Amount Received</span>
                  <span className="text-emerald-400 font-bold">₹{successfulBooking.amountPaid.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center py-2.5 leading-none">
                  <span className="text-zinc-500 uppercase">Stay Dates</span>
                  <span className="text-zinc-300 font-bold">{successfulBooking.checkIn} — {successfulBooking.checkOut}</span>
                </div>

                <div className="flex justify-between items-center pt-2 pb-1 leading-none">
                  <span className="text-zinc-500 uppercase">Razorpay Payment ID</span>
                  <span className="text-zinc-400 text-[10px] break-all">{successfulBooking.transactionId}</span>
                </div>

              </div>

              {/* Direct WhatsApp Share actions */}
              <div className="space-y-2.5">
                <a
                  href={`https://wa.me/919606001790?text=${encodeURIComponent(
                    `Hello Extreme Travel! I have successfully paid ₹${successfulBooking.amountPaid} via Razorpay Secure Gateway for Chikmagalur stay [Code: ${successfulBooking.stayCode}]. \nBooking Reference: ${successfulBooking.id} \nTransaction ID: ${successfulBooking.transactionId} \nDates: ${successfulBooking.checkIn} to ${successfulBooking.checkOut}. Please lock my reservation!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-white py-3.5 rounded-xl text-xxs font-mono uppercase font-black tracking-widest flex items-center justify-center gap-2 cursor-pointer transition"
                >
                  <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
                  </svg>
                  <span>Share confirmation voucher</span>
                </a>

                <button
                  onClick={() => setSuccessfulBooking(null)}
                  className="w-full bg-zinc-900 border border-zinc-850 text-zinc-400 hover:text-white py-3 rounded-xl text-xxs font-mono uppercase font-semibold"
                >
                  Dismiss Ledger Receipt
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* STICKY WHATSAPP BOOKING BUTTON AT BOTTOM RIGHT WITH EXACT SCREENSHOT MATCH: "Chat with us" */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#22c55e] hover:bg-[#16a34a] text-white px-4 py-2.5 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer">
        <a 
          href="https://wa.me/919606001790?text=Hello%20Extreme%2520Travel%2C%20I%20want%20details%20for%20Chikmagalur%20stays." 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2.5"
        >
          {/* Custom vector WhatsApp path logo */}
          <svg
            className="w-6 h-6 fill-current text-white"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
          </svg>
          <span className="font-bold text-xs font-sans tracking-wide">Chat with us</span>
        </a>
      </div>

    </div>
  );
}
