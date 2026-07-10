import React, { useState, useEffect, useRef } from 'react';
import { Location, Driver, RideBooking } from '../types';
import { Plane, MapPin, Compass, Navigation, RotateCw } from 'lucide-react';

interface MapSimulatorProps {
  pickup: Location | null;
  destination: Location | null;
  activeBooking: RideBooking | null;
  drivers: Driver[];
  onSelectPickup: (loc: Location) => void;
  onSelectDestination: (loc: Location) => void;
}

// Preset grid nodes representing locations in our map coordinates (0-100 scale for SVG view)
const mapNodes = [
  { id: "node_1", name: "Mumbai Chhatrapati Airport T2", x: 60, y: 35, icon: "airport" },
  { id: "node_2", name: "Marine Drive Promenade", x: 25, y: 85, icon: "shore" },
  { id: "node_3", name: "Colaba Causeway & Gateway of India", x: 40, y: 92, icon: "monument" },
  { id: "node_4", name: "Bandra Kurla Complex (BKC)", x: 55, y: 50, icon: "office" },
  { id: "node_5", name: "Juhu Beach Hotel Strip", x: 30, y: 30, icon: "hotel" },
  { id: "node_6", name: "Andheri Metro Hub", x: 45, y: 20, icon: "metro" },
  { id: "node_7", name: "Powai Luxury Lake Residences", x: 75, y: 25, icon: "lake" }
];

// Roads representing simple connected graph links
const roads = [
  { nodeA: "node_6", nodeB: "node_5" }, // Andheri - Juhu
  { nodeA: "node_5", nodeB: "node_1" }, // Juhu - Airport
  { nodeA: "node_6", nodeB: "node_1" }, // Andheri - Airport
  { nodeA: "node_1", nodeB: "node_7" }, // Airport - Powai
  { nodeA: "node_1", nodeB: "node_4" }, // Airport - BKC
  { nodeA: "node_4", nodeB: "node_2" }, // BKC - Marine Drive
  { nodeA: "node_5", nodeB: "node_4" }, // Juhu - BKC
  { nodeA: "node_2", nodeB: "node_3" }  // Marine Drive - Colaba Gateway
];

export default function MapSimulator({
  pickup,
  destination,
  activeBooking,
  drivers,
  onSelectPickup,
  onSelectDestination
}: MapSimulatorProps) {
  // Simulator driver coordinate tracks
  const [movingDriverPos, setMovingDriverPos] = useState<{ x: number, y: number } | null>(null);
  const animationRef = useRef<number | null>(null);
  const [radarPulse, setRadarPulse] = useState(true);

  // Translate lat/lng coordinates (e.g. 19.0896, 72.8656) into percentage SVG coordinates (x,y: range 20-80 roughly)
  const getCanvasCoords = (loc: Location) => {
    // Basic projection onto Mumbai-ish bounds
    const minLat = 18.91;
    const maxLat = 19.13;
    const minLng = 72.81;
    const maxLng = 72.92;

    const x = 10 + ((loc.lng - minLng) / (maxLng - minLng)) * 75;
    // SVGs have y pointing downwards, so we flip lat
    const y = 90 - ((loc.lat - minLat) / (maxLat - minLat)) * 75;

    return { x: Math.max(10, Math.min(x, 90)), y: Math.max(10, Math.min(y, 90)) };
  };

  const pCoords = pickup ? getCanvasCoords(pickup) : null;
  const dCoords = destination ? getCanvasCoords(destination) : null;

  // Pulse effect for radars
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarPulse(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Handle vehicle tracking animations when booking status evolves
  useEffect(() => {
    if (!activeBooking || !activeBooking.driver) {
      setMovingDriverPos(null);
      return;
    }

    const startCoords = getCanvasCoords(activeBooking.pickup);
    const endCoords = getCanvasCoords(activeBooking.destination);
    
    // Create driver starting position offset (simulate coming from their initial currentLat/currentLng)
    const driverOrigCoords = getCanvasCoords({
      name: "Driver Start",
      lat: activeBooking.driver.currentLat,
      lng: activeBooking.driver.currentLng
    });

    let progress = 0;
    const updateSimulation = () => {
      // If status is ACCEPTED, driver is heading toward pickup location
      if (activeBooking.status === 'ACCEPTED' || activeBooking.status === 'OTP_PENDING') {
        progress += 0.005; // speed parameter
        if (progress > 1) progress = 1;
        
        const currentX = driverOrigCoords.x + (startCoords.x - driverOrigCoords.x) * progress;
        const currentY = driverOrigCoords.y + (startCoords.y - driverOrigCoords.y) * progress;
        
        setMovingDriverPos({ x: currentX, y: currentY });
        
        // Notify API of simulation movement mock updates
        if (activeBooking.id && Math.random() < 0.15) {
          fetch('/api/driver/position-sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              driverId: activeBooking.driver!.id,
              lat: activeBooking.pickup.lat + (activeBooking.pickup.lat - activeBooking.driver!.currentLat) * (progress - 1),
              lng: activeBooking.pickup.lng + (activeBooking.pickup.lng - activeBooking.driver!.currentLng) * (progress - 1),
            })
          }).catch(() => {});
        }

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(updateSimulation);
        }
      } 
      // If status is IN_PROGRESS, driver is moving user towards destination
      else if (activeBooking.status === 'IN_PROGRESS') {
        progress += 0.003; // slightly slower travel
        if (progress > 1) progress = 1;

        const currentX = startCoords.x + (endCoords.x - startCoords.x) * progress;
        const currentY = startCoords.y + (endCoords.y - startCoords.y) * progress;

        setMovingDriverPos({ x: currentX, y: currentY });

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(updateSimulation);
        }
      } else {
        setMovingDriverPos(null);
      }
    };

    animationRef.current = requestAnimationFrame(updateSimulation);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [activeBooking?.status, activeBooking?.id]);

  const handleNodeClick = (node: typeof mapNodes[0]) => {
    // Determine mapping target (Pickup vs Destination)
    const locObj: Location = {
      name: node.name,
      lat: 18.91 + (90 - node.y) / 75 * 0.22, // Approximate back projected coords
      lng: 72.81 + (node.x - 10) / 75 * 0.11
    };

    if (!pickup) {
      onSelectPickup(locObj);
    } else if (!destination && locObj.name !== pickup.name) {
      onSelectDestination(locObj);
    } else {
      // reset and start pickup selection
      onSelectPickup(locObj);
    }
  };

  return (
    <div id="simulated-map" className="relative w-full h-[380px] md:h-[450px] bg-slate-950 rounded-2xl border border-blue-900/30 overflow-hidden shadow-2xl shadow-blue-900/10">
      
      {/* Grid Pattern Background overlay of pure technology and cyber-urban styling */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(2,6,23,0.85),rgba(2,6,23,0.85))] z-0"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000040_1px,transparent_1px),linear-gradient(to_bottom,#00000040_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Cyberpunk Top Radar Interface info bar */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
        <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur border border-blue-500/20 py-1.5 px-3 rounded-lg">
          <span className="relative flex h-2.5 w-2.5">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75 ${radarPulse ? 'block' : 'hidden'}`}></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
          </span>
          <span className="font-mono text-xxxs text-blue-400 tracking-wider">MUMBAI CORE DISPATCH HUD</span>
        </div>
        
        {/* Interactive manual reset button for Map nodes */}
        <button
          onClick={() => {
            // Pick default locations
            const coords: Record<string, { lat: number, lng: number }> = {
              "node_1": { lat: 19.0896, lng: 72.8656 },
              "node_2": { lat: 18.9433, lng: 72.8235 },
              "node_3": { lat: 18.9220, lng: 72.8347 },
              "node_4": { lat: 19.0607, lng: 72.8596 },
              "node_5": { lat: 19.1025, lng: 72.8267 },
              "node_6": { lat: 19.1197, lng: 72.8468 },
              "node_7": { lat: 19.1176, lng: 72.9060 }
            };
            onSelectPickup({
              name: "Marine Drive Promenade",
              lat: coords["node_2"].lat,
              lng: coords["node_2"].lng
            });
            onSelectDestination({
              name: "Mumbai Chhatrapati Airport T2",
              lat: coords["node_1"].lat,
              lng: coords["node_1"].lng
            });
          }}
          className="pointer-events-auto flex items-center gap-1.5 bg-slate-900/80 hover:bg-slate-800 border border-blue-700/30 hover:border-blue-400/50 py-1.5 px-2.5 rounded-lg text-xxxs font-mono text-gray-300 transition-all drop-shadow-md cursor-pointer"
          title="Reset map simulation stations"
        >
          <RotateCw className="w-3.5 h-3.5 text-blue-400" />
          <span>PRESET CORRIDOR</span>
        </button>
      </div>

      {/* Embedded Instructions Alert */}
      <div className="absolute bottom-3 left-3 bg-slate-900/95 backdrop-blur border border-blue-700/20 py-1.5 px-3 rounded-lg pointer-events-none z-20 max-w-[200px] md:max-w-[280px]">
        <p className="font-sans text-xxs text-gray-300">
          {!pickup 
            ? "👉 Click any node point on the grid to lock in your pickup." 
            : !destination 
              ? "👉 Cool! Now click another target node for your destination." 
              : "✔️ Route established! Click a grid point or submit form to recalculate."}
        </p>
      </div>

      {/* Active Vector Map Layout Content */}
      <svg className="w-full h-full relative z-10 select-none cursor-default" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#00f5ff" stopOpacity="0.8" />
          </linearGradient>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Base Road network mesh drawing */}
        {roads.map((road, index) => {
          const nodeSrc = mapNodes.find(n => n.id === road.nodeA);
          const nodeDst = mapNodes.find(n => n.id === road.nodeB);
          if (!nodeSrc || !nodeDst) return null;
          return (
            <line
              key={`road-${index}`}
              x1={nodeSrc.x}
              y1={nodeSrc.y}
              x2={nodeDst.x}
              y2={nodeDst.y}
              stroke="#0f172a"
              strokeWidth="1.2"
              strokeDasharray="0.8 1"
              opacity="0.7"
            />
          );
        })}

        {/* 2. Custom Neon Active Selected Route Path */}
        {pCoords && dCoords && (
          <>
            {/* Outline route projection path link */}
            <path
              d={`M ${pCoords.x} ${pCoords.y} Q ${(pCoords.x + dCoords.x) / 2 + 5} ${(pCoords.y + dCoords.y) / 2 - 8} ${dCoords.x} ${dCoords.y}`}
              fill="none"
              stroke="url(#routeGradient)"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="animate-pulse"
            />
            
            {/* Moving active data dots simulating road speed packets */}
            <path
              d={`M ${pCoords.x} ${pCoords.y} Q ${(pCoords.x + dCoords.x) / 2 + 5} ${(pCoords.y + dCoords.y) / 2 - 8} ${dCoords.x} ${dCoords.y}`}
              fill="none"
              stroke="#00ffff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="3 20"
              style={{
                strokeDashoffset: (activeBooking && activeBooking.status === 'IN_PROGRESS') ? -100 : 100,
                transition: 'stroke-dashoffset 8s linear infinite'
              }}
            />
          </>
        )}

        {/* 3. Static Grid Station Nodes */}
        {mapNodes.map((node) => {
          const isPickup = pickup && pickup.name === node.name;
          const isDest = destination && destination.name === node.name;
          
          return (
            <g
              key={node.id}
              onClick={() => handleNodeClick(node)}
              className="cursor-pointer group"
            >
              <circle
                cx={node.x}
                y={node.y}
                r="4.8"
                fill="url(#nodeGlow)"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              
              <circle
                cx={node.x}
                y={node.y}
                r={isPickup || isDest ? "2.5" : "1.6"}
                fill={isPickup ? "#ef4444" : isDest ? "#00ffff" : "#1e3a8a"}
                className="stroke-slate-900 stroke-1 group-hover:fill-blue-400 group-hover:stroke-blue-200 transition-all duration-300"
              />
              
              {/* Active text labels */}
              <text
                x={node.x}
                y={node.y - 3}
                fill={isPickup ? "#ff7b7b" : isDest ? "#00ffff" : "#475569"}
                fontSize="2.1"
                fontWeight={(isPickup || isDest) ? "700" : "500"}
                textAnchor="middle"
                className="font-sans tracking-wide transition-colors group-hover:fill-white select-none whitespace-nowrap"
              >
                {node.name.split(" ")[0]}
              </text>
            </g>
          );
        })}

        {/* 4. Other Online Fleet Drivers (Simulated Random Blips on grid) */}
        {drivers.map((drv) => {
          if (activeBooking && activeBooking.driver && activeBooking.driver.id === drv.id) return null; // handled by vehicle moving layer
          const coords = getCanvasCoords({ name: drv.name, lat: drv.currentLat, lng: drv.currentLng });
          
          return (
            <g key={`inactive-drv-${drv.id}`} opacity="0.75">
              <circle
                cx={coords.x}
                y={coords.y}
                r="1"
                fill={drv.vehicleType === "TAXI" ? "#3b82f6" : drv.vehicleType === "AUTO" ? "#f59e0b" : "#10b981"}
                className="animate-pulse"
              />
              <path
                d={`M ${coords.x} ${coords.y - 1} L ${coords.x + 0.8} ${coords.y + 1} L ${coords.x - 0.8} ${coords.y + 1} Z`}
                fill={drv.vehicleType === "TAXI" ? "#60a5fa" : drv.vehicleType === "AUTO" ? "#fbbf24" : "#34d399"}
                transform={`rotate(${Math.sin(parseInt(drv.id.slice(-1) || '1')) * 180}, ${coords.x}, ${coords.y})`}
              />
            </g>
          );
        })}

        {/* 5. ACTIVE TRIPPING DISPATCH: Driving Car Simulator Dot */}
        {movingDriverPos && activeBooking && (
          <g className="z-30">
            {/* Background locator ping */}
            <circle
              cx={movingDriverPos.x}
              y={movingDriverPos.y}
              r="4"
              fill="none"
              stroke={activeBooking.status === "IN_PROGRESS" ? "#00f5ff" : "#ef4444"}
              strokeWidth="0.4"
              className="animate-ping"
            />

            {/* Simulated taxi shape representor */}
            <circle
              cx={movingDriverPos.x}
              y={movingDriverPos.y}
              r="2.2"
              fill={activeBooking.vehicleType === "TAXI" ? "#2563eb" : activeBooking.vehicleType === "AUTO" ? "#eab308" : "#10b981"}
              className="stroke-white stroke-1"
            />
            
            {/* Fleet Label indicator */}
            <g transform={`translate(${movingDriverPos.x + 4.5}, ${movingDriverPos.y - 1})`}>
              <rect
                x="-1"
                y="-3"
                width="16"
                height="5"
                rx="1"
                fill="#0f172a"
                fillOpacity="0.9"
                stroke="#38bdf8"
                strokeWidth="0.3"
              />
              <text
                x="7"
                y="0.5"
                fill="white"
                fontSize="1.6"
                fontWeight="700"
                textAnchor="middle"
                className="font-mono"
              >
                {activeBooking.status === "IN_PROGRESS" ? "TRIP ACTIVE" : "DISPATCHING"}
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
