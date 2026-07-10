import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { Driver, RideBooking, HotelBooking, TourBooking, ChatMessage, Coupon, VehicleType, Location } from "./src/types.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK if API Key is available
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
let ai: GoogleGenAI | null = null;
if (GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API initialized successfully.");
  } catch (err) {
    console.error("Failed to initialize Gemini API:", err);
  }
}

// In-Memory Database State
const locations: Location[] = [
  { name: "Mumbai Chhatrapati Airport T2", lat: 19.0896, lng: 72.8656 },
  { name: "Marine Drive Promenade", lat: 18.9433, lng: 72.8235 },
  { name: "Colaba Causeway & Gateway of India", lat: 18.9220, lng: 72.8347 },
  { name: "Bandra Kurla Complex (BKC)", lat: 19.0607, lng: 72.8596 },
  { name: "Juhu Beach Hotel Strip", lat: 19.1025, lng: 72.8267 },
  { name: "Andheri Metro Hub", lat: 19.1197, lng: 72.8468 },
  { name: "Powai Luxury Lake Residences", lat: 19.1176, lng: 72.9060 }
];

const initialDrivers: Driver[] = [
  {
    id: "drv_1",
    name: "Ramesh Kumar",
    phone: "+91 98765 43210",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    rating: 4.8,
    vehicleType: "TAXI",
    vehicleName: "Hyundai Accent Prime",
    vehicleNumber: "MH 02 AA 1234",
    status: "ONLINE",
    currentLat: 19.0680,
    currentLng: 72.8450
  },
  {
    id: "drv_2",
    name: "Sandeep S.",
    phone: "+91 91234 56789",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    rating: 4.9,
    vehicleType: "AUTO",
    vehicleName: "Bajaj RE Premium Auto",
    vehicleNumber: "MH 03 BB 5678",
    status: "ONLINE",
    currentLat: 19.0980,
    currentLng: 72.8700
  },
  {
    id: "drv_3",
    name: "Vikram Rathore",
    phone: "+91 93456 78901",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    rating: 4.7,
    vehicleType: "BIKE",
    vehicleName: "Royal Enfield Classic 350",
    vehicleNumber: "MH 01 CC 9876",
    status: "ONLINE",
    currentLat: 19.0520,
    currentLng: 72.8350
  },
  {
    id: "drv_4",
    name: "Anil Deshmukh",
    phone: "+91 94567 12345",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    rating: 4.6,
    vehicleType: "TAXI",
    vehicleName: "Suzuki Dzire Blue",
    vehicleNumber: "MH 04 DD 1122",
    status: "ONLINE",
    currentLat: 19.1100,
    currentLng: 72.8900
  }
];

let dbDrivers: Driver[] = [...initialDrivers];

const coupons: Coupon[] = [
  { code: "XTREME50", discountPercent: 50, maxDiscount: 150, minBookingValue: 100, description: "Get 50% off ride bookings up to ₹150!" },
  { code: "TRAVELLER", discountPercent: 20, maxDiscount: 1000, minBookingValue: 500, description: "Save 20% on Hotels and Tour packages up to ₹1000." },
  { code: "RAPIDOXT", discountPercent: 15, maxDiscount: 50, minBookingValue: 50, description: "Special 15% off on lightning Bike rentals!" },
  { code: "FIRSTWELCOME", discountPercent: 30, maxDiscount: 300, minBookingValue: 200, description: "30% off standard trip for new users!" }
];

let dbUsers = [
  {
    id: "usr_1",
    name: "Guest Explorer",
    phone: "+91 98000 00000",
    email: "shalyagaonkar@gmail.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    balance: 1500, // Initial premium wallet balance
    isDriver: false,
    isAdmin: true // Built-in admin dashboard access
  }
];

let dbRideBookings: RideBooking[] = [
  {
    id: "b_1",
    userId: "usr_1",
    userName: "Guest Explorer",
    userPhone: "+91 98000 00000",
    vehicleType: "TAXI",
    pickup: locations[0],
    destination: locations[1],
    distance: 18.2,
    duration: 35,
    fare: 450,
    otp: "4829",
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    rating: 5,
    review: "Stellar taxi ride! The premium accent vehicle was squeaky clean, and Vikram Rathore arrived ahead of time. Fast dispatch."
  },
  {
    id: "b_2",
    userId: "usr_1",
    userName: "Guest Explorer",
    userPhone: "+91 98000 00000",
    vehicleType: "BIKE",
    pickup: locations[2],
    destination: locations[3],
    distance: 9.5,
    duration: 18,
    fare: 110,
    otp: "1593",
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    rating: 4,
    review: "Rapido style bike rental is incredibly cost efficient. Recommended for Mumbai traffic jams."
  }
];

let dbHotelBookings: HotelBooking[] = [
  {
    id: "h_1",
    userId: "usr_1",
    hotelName: "Extreme Blue Vista Resort",
    location: "Goa Beach Strip",
    checkIn: "2026-06-15",
    checkOut: "2026-06-20",
    guests: 2,
    rooms: 1,
    fare: 7500,
    status: "BOOKED",
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  }
];

let dbTourBookings: TourBooking[] = [
  {
    id: "t_1",
    userId: "usr_1",
    packageName: "Serene Kerala Houseboat Retreat",
    location: "Alleppey, Kerala",
    travelDate: "2026-07-10",
    duration: "4 Days, 3 Nights",
    people: 3,
    fare: 14999,
    status: "BOOKED",
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString()
  }
];

// Helper to calculate distance dynamically based on latitude/longitude (Haversine formula approximation)
function calculateHaversineDistance(loc1: Location, loc2: Location) {
  const R = 6371; // Earth major radius in km
  const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
  const dLng = (loc2.lng - loc1.lng) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 10) / 10;
}

// REST API Endpoints

// Razorpay Order Creation API
app.post("/api/payment/create-order", async (req, res) => {
  try {
    const { amount, currency = "INR", receipt } = req.body;
    // Load from environment or use user provided secure live credentials
    const keyId = process.env.RAZORPAY_KEY_ID || "rzp_live_StCGrX25cCk27O";
    const keySecret = process.env.RAZORPAY_KEY_SECRET || "dXNiyM3czTHNM9H5MUDIl5uR";

    const authString = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    
    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Basic ${authString}`
      },
      body: JSON.stringify({
        amount: Math.round(Number(amount) * 100), // convert rupees to paise
        currency,
        receipt: receipt || `rec_chik_${Date.now()}`
      })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Razorpay API Response error:", data);
      return res.status(response.status).json({ error: data.error || "Failed key validation / order creation" });
    }
    
    res.json({
      success: true,
      keyId,
      orderId: data.id,
      amount: data.amount,
      currency: data.currency
    });
  } catch (err: any) {
    console.error("Razorpay order creation error handler:", err);
    res.status(500).json({ error: err.message || "Internal Payment Exception" });
  }
});

// Locations
app.get("/api/locations", (req, res) => {
  res.json(locations);
});

// Users and Profile Auth
app.post("/api/auth/login", (req, res) => {
  const { phone, email, name, avatar } = req.body;
  let user = dbUsers.find(u => u.phone === phone || u.email === email);
  if (!user) {
    user = {
      id: "usr_" + (dbUsers.length + 1),
      name: name || "New Explorer",
      phone: phone || "+91 99999 88888",
      email: email || "explore@extremetravel.com",
      avatar: avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      balance: 1000, // starting balance gift
      isDriver: false,
      isAdmin: false
    };
    dbUsers.push(user);
  }
  res.json(user);
});

// Toggle Driver status on profile
app.post("/api/auth/be-driver", (req, res) => {
  const { userId, vehicleType, vehicleName, vehicleNumber } = req.body;
  const user = dbUsers.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  user.isDriver = true;
  
  // Register or sync driver in dbDrivers list
  let driver = dbDrivers.find(d => d.id === `drv_${user.id}`);
  if (!driver) {
    driver = {
      id: `drv_${user.id}`,
      name: user.name,
      phone: user.phone,
      avatar: user.avatar,
      rating: 5.0,
      vehicleType: vehicleType || "TAXI",
      vehicleName: vehicleName || "Extreme Sports Hatchback",
      vehicleNumber: vehicleNumber || "MH 01 EX 9999",
      status: "ONLINE",
      currentLat: 19.0760,
      currentLng: 72.8777
    };
    dbDrivers.push(driver);
  } else {
    driver.status = "ONLINE";
    if (vehicleType) driver.vehicleType = vehicleType;
    if (vehicleName) driver.vehicleName = vehicleName;
    if (vehicleNumber) driver.vehicleNumber = vehicleNumber;
  }

  res.json({ user, driver });
});

// Admin management APIs
app.get("/api/admin/metrics", (req, res) => {
  const totalRides = dbRideBookings.length;
  const completedRides = dbRideBookings.filter(b => b.status === "COMPLETED");
  const cancelledRides = dbRideBookings.filter(b => b.status === "CANCELLED");

  // Sum revenues from completed rides, hotels and tours
  const rideRevenue = completedRides.reduce((sum, r) => sum + r.fare, 0);
  const hotelRevenue = dbHotelBookings.filter(h => h.status === "BOOKED").reduce((sum, h) => sum + h.fare, 0);
  const tourRevenue = dbTourBookings.filter(t => t.status === "BOOKED").reduce((sum, t) => sum + t.fare, 0);
  const totalRevenue = rideRevenue + hotelRevenue + tourRevenue;

  res.json({
    revenue: {
      total: totalRevenue,
      rides: rideRevenue,
      hotels: hotelRevenue,
      tours: tourRevenue
    },
    counts: {
      rides: totalRides,
      completed: completedRides.length,
      cancelled: cancelledRides.length,
      drivers: dbDrivers.length,
      users: dbUsers.length,
      hotelsBooked: dbHotelBookings.length,
      toursBooked: dbTourBookings.length
    },
    fleetBreakdown: {
      taxi: dbDrivers.filter(d => d.vehicleType === "TAXI").length,
      auto: dbDrivers.filter(d => d.vehicleType === "AUTO").length,
      bike: dbDrivers.filter(d => d.vehicleType === "BIKE").length,
    }
  });
});

app.get("/api/admin/drivers", (req, res) => {
  res.json(dbDrivers);
});

app.post("/api/admin/drivers/toggle", (req, res) => {
  const { driverId } = req.body;
  const driver = dbDrivers.find(d => d.id === driverId);
  if (driver) {
    driver.status = driver.status === "ONLINE" ? "OFFLINE" : "ONLINE";
  }
  res.json(dbDrivers);
});

app.get("/api/admin/users", (req, res) => {
  res.json(dbUsers);
});

// Wallet balance update
app.post("/api/wallet/topup", (req, res) => {
  const { userId, amount } = req.body;
  const user = dbUsers.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  user.balance += Number(amount);
  res.json(user);
});

// Get coupons & Validate Coupon Code
app.get("/api/coupons", (req, res) => {
  res.json(coupons);
});

app.post("/api/coupons/apply", (req, res) => {
  const { code, amount } = req.body;
  const coupon = coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase());
  if (!coupon) {
    return res.status(400).json({ success: false, error: "Invalid Coupon Code!" });
  }
  if (amount < coupon.minBookingValue) {
    return res.status(400).json({ success: false, error: `Minimum booking value of ₹${coupon.minBookingValue} required.` });
  }
  const calculatedDiscount = Math.min((coupon.discountPercent / 100) * amount, coupon.maxDiscount);
  res.json({ success: true, discount: calculatedDiscount, code: coupon.code });
});

// Trip Ride Fare Calculator
app.post("/api/rides/calculate", (req, res) => {
  const { pickup, destination, vehicleType } = req.body;
  const dist = calculateHaversineDistance(pickup, destination);
  
  // High fidelity custom rate metrics (base, km, speed)
  let baseRate = 50;
  let perKmRate = 12;
  let speedMultiplier = 1.0;

  if (vehicleType === "BIKE") {
    baseRate = 20;
    perKmRate = 6;
  } else if (vehicleType === "AUTO") {
    baseRate = 30;
    perKmRate = 9;
  } else if (vehicleType === "TAXI") {
    baseRate = 60;
    perKmRate = 15;
  }

  // Duration approx
  const mins = Math.max(Math.round(dist * 1.8), 5);
  const rawFare = baseRate + (dist * perKmRate);
  const roundedFare = Math.round(rawFare);

  res.json({
    distance: dist,
    duration: mins,
    fare: roundedFare,
    vehicleType
  });
});

// Request & Book a ride
app.post("/api/rides/book", (req, res) => {
  const { userId, pickup, destination, vehicleType, coinFare, distance, duration, couponCode, discount } = req.body;
  
  const user = dbUsers.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const chosenFare = coinFare - (discount || 0);
  if (user.balance < chosenFare) {
    return res.status(400).json({ error: "Insufficient wallet balance. Please top up." });
  }

  // Find nearest available driver for the vehicle level
  const availableDrivers = dbDrivers.filter(d => d.status === "ONLINE" && d.vehicleType === vehicleType);
  if (availableDrivers.length === 0) {
    return res.status(400).json({ error: `Currently all our Extreme ${vehicleType} operators are engaged. Retrying in seconds...` });
  }

  // Select driver
  const assignedDriver = availableDrivers[Math.floor(Math.random() * availableDrivers.length)];
  assignedDriver.status = "BUSY";

  // Deduct fare
  user.balance -= chosenFare;

  // Generate OTP
  const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();

  const newRideBooking: RideBooking = {
    id: "b_" + (dbRideBookings.length + Math.round(Math.random() * 1000) + 10),
    userId: user.id,
    userName: user.name,
    userPhone: user.phone,
    driver: assignedDriver,
    vehicleType,
    pickup,
    destination,
    distance,
    duration,
    fare: chosenFare,
    otp: generatedOtp,
    status: "ACCEPTED", // driver auto-acccepts
    couponCode,
    discount,
    createdAt: new Date().toISOString()
  };

  dbRideBookings.push(newRideBooking);
  res.json({ success: true, booking: newRideBooking });
});

// Custom simulation updates (for live rides & changing coordinate markers)
app.post("/api/rides/status-update", (req, res) => {
  const { bookingId, status, driverId } = req.body;
  const booking = dbRideBookings.find(b => b.id === bookingId);
  if (!booking) return res.status(404).json({ error: "Booking session not found" });

  booking.status = status;

  if (status === "COMPLETED" || status === "CANCELLED") {
    if (booking.driver) {
      const activeDriver = dbDrivers.find(d => d.id === booking.driver!.id);
      if (activeDriver) activeDriver.status = "ONLINE";
    }
  }

  res.json({ success: true, booking });
});

// Update driver simulation latitude/longitude
app.post("/api/driver/position-sync", (req, res) => {
  const { driverId, lat, lng } = req.body;
  const driver = dbDrivers.find(d => d.id === driverId);
  if (driver) {
    driver.currentLat = lat;
    driver.currentLng = lng;
    return res.json({ success: true, driver });
  }
  res.status(404).json({ error: "Driver profile not found" });
});

// Book Hotels & Tours
app.post("/api/hotels/book", (req, res) => {
  const { userId, hotelName, checkIn, checkOut, guests, rooms, fare } = req.body;
  const user = dbUsers.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  if (user.balance < fare) {
    return res.status(400).json({ error: "Insufficient wallet balance for resort reservation." });
  }

  user.balance -= fare;
  const newHotelBooking: HotelBooking = {
    id: "h_" + (dbHotelBookings.length + 101),
    userId,
    hotelName,
    location: "Premium City Oasis",
    checkIn,
    checkOut,
    guests: Number(guests),
    rooms: Number(rooms),
    fare,
    status: "BOOKED",
    createdAt: new Date().toISOString()
  };

  dbHotelBookings.push(newHotelBooking);
  res.json({ success: true, booking: newHotelBooking, balance: user.balance });
});

app.post("/api/tours/book", (req, res) => {
  const { userId, packageName, location, travelDate, duration, people, fare } = req.body;
  const user = dbUsers.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  if (user.balance < fare) {
    return res.status(400).json({ error: "Insufficient wallet balance for tour reservation." });
  }

  user.balance -= fare;
  const newTourBooking: TourBooking = {
    id: "t_" + (dbTourBookings.length + 101),
    userId,
    packageName,
    location,
    travelDate,
    duration,
    people: Number(people),
    fare,
    status: "BOOKED",
    createdAt: new Date().toISOString()
  };

  dbTourBookings.push(newTourBooking);
  res.json({ success: true, booking: newTourBooking, balance: user.balance });
});

// Bookings History Getter
app.get("/api/history/:userId", (req, res) => {
  const { userId } = req.params;
  const rides = dbRideBookings.filter(b => b.userId === userId || (b.driver && b.driver.id === `drv_${userId}`));
  const hotels = dbHotelBookings.filter(h => h.userId === userId);
  const tours = dbTourBookings.filter(t => t.userId === userId);
  res.json({ rides, hotels, tours });
});

// Ratings & Reviews handler
app.post("/api/bookings/rate", (req, res) => {
  const { bookingId, bookingType, rating, review } = req.body;
  if (bookingType === "RIDE") {
    const booking = dbRideBookings.find(b => b.id === bookingId);
    if (booking) {
      booking.rating = Number(rating);
      booking.review = review;
      
      // Update driver aggregate rating dynamically
      if (booking.driver) {
        const driver = dbDrivers.find(d => d.id === booking.driver!.id);
        if (driver) {
          // average existing completed ratings
          const driverRides = dbRideBookings.filter(b => b.driver && b.driver.id === driver.id && b.rating);
          const totalRating = driverRides.reduce((sum, r) => sum + (r.rating || 5), 0) + Number(rating);
          driver.rating = Math.round((totalRating / (driverRides.length + 1)) * 10) / 10;
        }
      }
      return res.json({ success: true, booking });
    }
  } else if (bookingType === "HOTEL") {
    const booking = dbHotelBookings.find(b => b.id === bookingId);
    if (booking) {
      booking.rating = Number(rating);
      booking.review = review;
      return res.json({ success: true, booking });
    }
  } else if (bookingType === "TOUR") {
    const booking = dbTourBookings.find(b => b.id === bookingId);
    if (booking) {
      booking.rating = Number(rating);
      booking.review = review;
      return res.json({ success: true, booking });
    }
  }
  res.status(400).json({ error: "Booking target unable to review" });
});

// Gemini-Powered Chat Customer Support Bot Router
app.post("/api/support/chat", async (req, res) => {
  const { messages }: { messages: ChatMessage[] } = req.body;
  
  if (!messages || messages.length === 0) {
    return res.status(400).json({ error: "Messages payload required." });
  }

  // Format historical messages for context
  const conversationContext = messages.map(msg => `${msg.sender}: ${msg.text}`).join("\n");
  const fallbackReplies = [
    "Thank you for contacting Extreme Travel Customer Care! How can I assist you with your premium ride booking or hotel reservation today?",
    "We have 24/7 operators active on the road. Standard Indian Taxi, Bajaj RE Auto, and motorcycle bike rentals are online. Are you trying to book a ride or check a coupon code?",
    "You can top up your Extreme Wallet by clicking your user profile or in checkout. Your current wallet balance is pre-loaded with free simulation credits!",
    "To trace your driver live, request a ride on our home slider. After typing your pickup and target stations (e.g., Marine Drive to Mumbai Chhatrapati Airport), the vehicle route will animate dynamically.",
    "The required Ride OTP security code can be validated directly inside the Driver Portal view (accessible from the bottom left panel or profile switcher!) to kick off the trip simulation immediately."
  ];

  const defaultMockResponse = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];

  if (ai) {
    try {
      const systemInstruction = `You are a premium, friendly customer support bot for 'Extreme Travel' (an premium Indian online travel agent and on-demand taxi, auto, and bike rental app like MakeMyTrip, Rapido, and Uber combined, with sleek dark blue carbon visuals).
You can answer travel itinerary questions advice, guide users on ride bookings (Taxi, Rickshaw Auto, Enfield Bikes), explain OTP validation steps, explain wallet topup features, describe popular tourist locations in Mumbai/India, and recommend our active coupons like XTREME50, TRAVELLER, and RAPIDOXT.
Be exciting, structured, elegant, professional, and clear. Keep response within 3 sentences. No technical system jargon.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { role: "user", parts: [{ text: `${systemInstruction}\n\nHere is the ongoing chat history. Write the next logical, helpful reply as the customer assistant Bot:\n\n${conversationContext}` }] }
        ],
        config: {
          temperature: 0.7,
        }
      });

      const generatedReply = response.text || defaultMockResponse;
      return res.json({ reply: generatedReply });
    } catch (err) {
      console.error("Gemini query execution error, using fallback bot engine:", err);
      return res.json({ reply: defaultMockResponse });
    }
  } else {
    // Elegant fallback AI simulator which responds based on matches
    const lastMsgUser = messages[messages.length - 1].text.toLowerCase();
    let computedReply = defaultMockResponse;

    if (lastMsgUser.includes("ride") || lastMsgUser.includes("book") || lastMsgUser.includes("cab") || lastMsgUser.includes("taxi")) {
      computedReply = "Our Extreme Taxi luxury cabs can be booked instantly by specifying your station and destination. A live driver will automatically accept and proceed with an assigned OTP passcode!";
    } else if (lastMsgUser.includes("otp") || lastMsgUser.includes("code") || lastMsgUser.includes("start")) {
      computedReply = "Your unique 4-digit Ride OTP is visible in your active ride status panel. Share this with your Extreme driver (or key it yourself in the Driver Panel) to trigger standard ride simulation!";
    } else if (lastMsgUser.includes("coupon") || lastMsgUser.includes("discount") || lastMsgUser.includes("promo")) {
      computedReply = "Save big using promo coupon 'XTREME50' for 50% off ride hailing, or 'TRAVELLER' to slash prices on luxury resort packages. Copy it in our coupons carousel!";
    } else if (lastMsgUser.includes("wallet") || lastMsgUser.includes("money") || lastMsgUser.includes("pay") || lastMsgUser.includes("credits")) {
      computedReply = "Your online Extreme Wallet is pre-loaded with simulated credits upon signup! Top up additional rupees by opening the user quick profile drawer.";
    }

    return res.json({ reply: computedReply });
  }
});

// Configure Vite middleware or custom static serve based on environment
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Development environment: Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Production environment: Serving compiled static build from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Extreme Travel Server running on http://localhost:${PORT}`);
  });
}

initServer().catch(err => {
  console.error("Critical server boot failure:", err);
});
