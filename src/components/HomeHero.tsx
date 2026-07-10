import React from 'react';
import { Compass, Users, Clock, Award, Shield, Star, ThumbsUp, MapPin, ChevronRight, PhoneCall, Mail, MessageSquare } from 'lucide-react';

interface HomeHeroProps {
  onScrollToTabs: () => void;
}

export default function HomeHero({ onScrollToTabs }: HomeHeroProps) {
  
  const popularPlaces = [
    {
      name: "Gateway of India Plaza",
      location: "Colaba, Mumbai",
      image: "https://images.unsplash.com/photo-1598305374828-dd692d9d96bb?w=500&auto=format&fit=crop&q=80",
      rating: "4.9",
      trips: "12k+"
    },
    {
      name: "Marine Drive Flyover Corridor",
      location: "Marine Lines, Mumbai",
      image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=500&auto=format&fit=crop&q=80",
      rating: "4.8",
      trips: "25k+"
    },
    {
      name: "BKC Modern Business Hub",
      location: "Bandra East, Mumbai",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=80",
      rating: "4.7",
      trips: "18k+"
    },
    {
      name: "Powai Luxury Lake Strip",
      location: "Powai Lake, Mumbai",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80",
      rating: "4.9",
      trips: "9k+"
    }
  ];

  const packageTourDestinations = [
    {
      title: "Goa Premium Gold Coast Escape",
      location: "Goa Sunset Strip",
      duration: "5 Days, 4 Nights",
      price: "₹7,500/person",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=80"
    },
    {
      title: "Kerala Houseboat Alleppey Tour",
      location: "Alleppey, Backwaters",
      duration: "4 Days, 3 Nights",
      price: "₹14,999/person",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=500&auto=format&fit=crop&q=80"
    },
    {
      title: "Himalayan Foothills Jeep Trek",
      location: "Manali & Solang Valley",
      duration: "6 Days, 5 Nights",
      price: "₹18,500/person",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=500&auto=format&fit=crop&q=80"
    }
  ];

  const reasons = [
    {
      icon: <Clock className="w-10 h-10 text-blue-400" />,
      title: "Zero Min Dispatch Guarantee",
      desc: "Our high-density driver cluster across Mumbai, BKC, and Juhu ensures an active rider blip accepts requests in under 15 seconds."
    },
    {
      icon: <Shield className="w-10 h-10 text-cyan-400" />,
      title: "Extreme Secure OTP Starts",
      desc: "Every taxi, auto, or motorcycle run is guarded by high-security 4-digit OTP validations. No driver can start trips unilaterally."
    },
    {
      icon: <Award className="w-10 h-10 text-indigo-400" />,
      title: "Luxury High-Rating Fleet",
      desc: "Drivers undergo strict vehicle inspection. Enjoy premium Hyundai sedans, Royal Enfield Cruisers, and upgraded Bajaj Autos."
    }
  ];

  const testimonials = [
    {
      name: "Ananya Deshpande",
      role: "Corporate Lead, BKC",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
      comment: "Extreme Travel's cab matching is magical. Navigating Colaba to Bandra with live vector tracks is my daily routine. Flawless UI!",
      stars: 5
    },
    {
      name: "Rohan Malhotra",
      role: "Travel Vlogger",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80",
      comment: "I reserved the Kerala Houseboat package. The wallet deduction, discount codes, and local support chat with custom tips were absolutely super.",
      stars: 5
    },
    {
      name: "Meera Sen",
      role: "Senior UX Consultant",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
      comment: "The glassmorphism styling and dark-blue visuals are so pleasant compared to legacy yellow/white apps. Ride tracking is fully smooth.",
      stars: 5
    }
  ];

  return (
    <div className="w-full text-white bg-slate-950">
      
      {/* 1. Header Banner background visual */}
      <div className="relative min-h-[500px] md:min-h-[620px] flex items-center justify-center overflow-hidden">
        
        {/* Visual background image representing sleek city grids and high performance roads */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1496568818309-53d7c7087474?w=1800&auto=format&fit=crop&q=80')] bg-cover bg-center bg-no-repeat opacity-40 mix-blend-lighten scale-105 transition-all duration-1000"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-blue-950/40"></div>
        
        {/* Animated ambient particle vectors */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-950/75 border border-blue-500/30 px-3.5 py-1.5 rounded-full mb-6 shadow-lg shadow-blue-500/5 hover:border-blue-400 transition-all">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span className="font-mono text-xxxs tracking-widest text-cyan-300 uppercase">
              REVOLUTIONIZING INDIAN TRANSIT & EXPEDITIONS
            </span>
          </div>

          <h1 className="font-sans font-black text-4xl sm:text-6xl tracking-tight leading-none text-slate-100 mb-6 drop-shadow-md">
            CHALLENGE THE ORDINARY. <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-white bg-clip-text text-transparent">
              BOOK AUTOMATED DISPATCH.
            </span>
          </h1>

          <p className="font-sans text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Experience ultra-premium ride matching with Indian Rapido density and MakeMyTrip resort reservations. Secure OTP clearances, active live progress charts, and Gemini AI companion inside one dark UI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onScrollToTabs}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-cyan-500/20 hover:scale-[1.02] active:scale-95 transition-all text-sm cursor-pointer"
            >
              <span>DISPATCH REQUISITION</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-4 font-mono text-xxs text-gray-400 tracking-wider">
              <span className="border-l border-slate-800 pl-4">⚡ 0 MIN DELAY</span>
              <span className="border-l border-slate-800 pl-4">⭐ 4.97★ DISPATCH DISCIPLINE</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Popular Destinations Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-900">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="font-mono text-xxxxs text-blue-400 tracking-widest uppercase block mb-1">LOCAL DISPATCH CORRIDORS</span>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight text-white mb-2">
              Popular Destination Nodes
            </h2>
            <p className="font-sans text-slate-400 text-xs">High-traffic stations where Extreme taxi, auto, and bikers operate continuously.</p>
          </div>
          <button onClick={onScrollToTabs} className="text-xs font-mono text-cyan-400 hover:text-white transition-colors mt-4 md:mt-0 flex items-center gap-1 cursor-pointer">
            <span>DISPATCH INTERFACE</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularPlaces.map((place, idx) => (
            <div
              key={`popular-place-${idx}`}
              onClick={onScrollToTabs}
              className="group relative h-72 rounded-2xl overflow-hidden border border-slate-900 hover:border-blue-600/40 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-blue-500/5 bg-slate-900"
            >
              <div className="absolute inset-0 bg-slate-950">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-70 group-hover:opacity-85"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <div className="flex items-center gap-1 bg-blue-950/80 border border-blue-500/20 px-2 py-0.5 rounded-md w-fit mb-2">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  <span className="font-mono text-xxxxs font-bold text-gray-100">{place.rating}</span>
                </div>
                <h3 className="font-sans font-bold text-sm text-white group-hover:text-blue-300 transition-colors leading-snug">
                  {place.name}
                </h3>
                <p className="font-sans text-xxs text-slate-400 flex items-center gap-1 mt-1 font-light">
                  <MapPin className="w-3 h-3 text-red-500" />
                  <span>{place.location}</span>
                </p>
                <p className="font-mono text-xxxxs text-blue-400 tracking-wider mt-2 bg-slate-950/50 py-1 px-2 rounded w-fit">
                  {place.trips} RUNS MONTHLY
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Trending Packages Carousel */}
      <section className="py-16 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center md:text-left">
            <span className="font-mono text-xxxxs text-cyan-400 tracking-widest uppercase block mb-1">LUXURY EXPEDITIONS</span>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight text-white mb-2">
              Trending Travel Packages
            </h2>
            <p className="font-sans text-slate-400 text-xs text-center md:text-left">Curated high-adrenaline and serene Indian destinations featuring pre-arranged accommodations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packageTourDestinations.map((pkg, idx) => (
              <div
                key={`pkg-${idx}`}
                className="bg-slate-950 rounded-2xl border border-blue-950 overflow-hidden shadow-xl hover:border-blue-700/30 transition-all group"
              >
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
                  <div className="absolute top-3 left-3 bg-cyan-950/90 border border-cyan-500/30 rounded-lg px-2.5 py-1 font-mono text-xxs text-cyan-300">
                    {pkg.duration}
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-sans text-xxs text-gray-400 font-light flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-blue-400" />
                      {pkg.location}
                    </span>
                    <div className="flex items-center gap-1 font-mono text-xxs text-yellow-400 bg-yellow-950/40 p-1 rounded">
                      <Star className="w-3 h-3 fill-yellow-400" />
                      <span>{pkg.rating}</span>
                    </div>
                  </div>

                  <h3 className="font-sans font-bold text-sm text-white group-hover:text-cyan-300 transition-colors mb-4 line-clamp-1">
                    {pkg.title}
                  </h3>

                  <div className="h-px bg-slate-900 mb-4"></div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-sans text-xxxxs text-gray-500 block">STARTING VALUE</span>
                      <span className="font-mono text-sm font-extrabold text-blue-400">{pkg.price}</span>
                    </div>
                    <button
                      onClick={onScrollToTabs}
                      className="bg-blue-600/25 hover:bg-blue-600 border border-blue-500/30 hover:border-blue-500 text-xs font-semibold px-4 py-2 rounded-lg text-blue-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Book Tour
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-900">
        <div className="text-center mb-12">
          <span className="font-mono text-xxxxs text-blue-400 tracking-widest uppercase block mb-1">THE EXTREME EDGE</span>
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight text-white mb-2">
            Why Choose Our Dispatch Network
          </h2>
          <p className="font-sans text-slate-400 text-xs max-w-lg mx-auto">Blending the best characteristics of traditional trip planning with dynamic multi-vehicular booking.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <div
              key={`reason-${idx}`}
              className="p-6 bg-slate-900/60 border border-blue-900/10 rounded-2xl hover:border-blue-600/30 hover:bg-slate-900 transition-all shadow-md group"
            >
              <div className="mb-4 p-3 bg-slate-950 w-fit rounded-xl border border-slate-800 group-hover:scale-110 transition-transform">
                {reason.icon}
              </div>
              <h3 className="font-sans font-bold text-base text-white mb-2 group-hover:text-blue-300 transition-colors">
                {reason.title}
              </h3>
              <p className="font-sans text-gray-400 text-xs leading-relaxed font-light">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section className="py-16 bg-slate-900/60 border-t border-b border-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-mono text-xxxxs text-cyan-400 tracking-widest uppercase block mb-1">TRAVEL LOGS & TESTIMONY</span>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight text-white mb-2">
              User Experiences
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <div
                key={`test-${idx}`}
                className="bg-slate-950 p-6 rounded-2xl border border-slate-900 relative flex flex-col justify-between"
              >
                <div className="mb-4">
                  {/* Testimonial Stars */}
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: test.stars }).map((_, sIdx) => (
                      <Star key={`s-${sIdx}`} className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <p className="font-sans text-gray-300 text-xs italic font-light leading-relaxed">
                    &ldquo;{test.comment}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-900 mt-4">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-10 h-10 rounded-full border border-blue-500/20 object-cover"
                  />
                  <div>
                    <h4 className="font-sans font-semibold text-xs text-white">{test.name}</h4>
                    <span className="font-mono text-xxxxs text-cyan-400">{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact and Footer Details */}
      <footer className="bg-slate-950 border-t border-blue-900/20 pt-12 pb-8 text-xs text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-1.5">
                <Compass className="w-5 h-5 text-blue-500 animate-spin-slow" />
                <span className="font-sans font-black tracking-tighter text-base text-white">EXTREME TRAVEL</span>
              </div>
              <p className="font-sans text-xxs text-gray-500 max-w-xs font-light">
                India's foremost high-dispatch automated tour matching platform. Merging taxi efficiency, hotel bookings, and automated fleet tracking under a dark carbon glass UI.
              </p>
            </div>

            <div>
              <h4 className="font-sans font-extrabold text-white text-xs tracking-wider uppercase mb-4">DISPATCH CHANNELS</h4>
              <ul className="space-y-2 font-light text-xxs">
                <li><button onClick={onScrollToTabs} className="hover:text-white transition-colors cursor-pointer">Extreme Sedan Taxi</button></li>
                <li><button onClick={onScrollToTabs} className="hover:text-white transition-colors cursor-pointer">Bajaj RE Rickshaw Auto</button></li>
                <li><button onClick={onScrollToTabs} className="hover:text-white transition-colors cursor-pointer">Royal Enfield Motocycle Rent</button></li>
                <li><button onClick={onScrollToTabs} className="hover:text-white transition-colors cursor-pointer">Luxury Coast Resorts</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-sans font-extrabold text-white text-xs tracking-wider uppercase mb-4">RESOURCES</h4>
              <ul className="space-y-2 font-light text-xxs">
                <li><a href="#simulated-map" className="hover:text-white transition-colors">Mumbai Core HUD Map</a></li>
                <li><a href="#offers-section" className="hover:text-white transition-colors">Offers & Coupons (XTREME50)</a></li>
                <li><a href="#support-section" className="hover:text-white transition-colors">Gemini Support Chat (24/7)</a></li>
                <li><a href="#system-stats" className="hover:text-white transition-colors">Fleet Performance Analytics</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-sans font-extrabold text-white text-xs tracking-wider uppercase mb-4">SUPPORT CENTER</h4>
              <p className="font-sans text-gray-500 text-xxs font-light">
                Our support agents and Gemini LLM assistants are standing by around the clock.
              </p>
              <div className="space-y-1.5 font-mono text-xxs">
                <div className="flex items-center gap-2"><PhoneCall className="w-3.5 h-3.5 text-blue-400" /> <span>+91 98000 00000</span></div>
                <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-cyan-400" /> <span>support@extremetravel.com</span></div>
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-900 my-6"></div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-gray-600 font-mono text-xxxs tracking-widest uppercase">
            <span>© 2026 Extreme Travel Co. Ltd. No rights reserved.</span>
            <span className="mt-2 sm:mt-0">CRAFTED FOR PEAK DEPLOYMENT INC.</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
