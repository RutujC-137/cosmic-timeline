// src/App.jsx
import React, { useState } from 'react';
import { celestialPlanets } from './config/celestialData';
import SolarSystemCanvas from './components/SolarSystemCanvas';
import { Orbit, Calendar, ChevronRight, Layers, Compass } from 'lucide-react';

export default function App() {
  const [activePlanetId, setActivePlanetId] = useState('earth');
  const [timelineIdx, setTimelineIdx] = useState(0);

  const selectedPlanet = celestialPlanets.find(p => p.id === activePlanetId);
  const activeEvent = selectedPlanet.timeline?.[timelineIdx] || selectedPlanet.timeline?.[0];

  const handlePlanetChange = (id) => {
    setActivePlanetId(id);
    setTimelineIdx(0);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 font-sans antialiased overflow-x-hidden flex flex-col">
      {/* GLOBAL SYSTEM NAVIGATION BAR */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Orbit className="h-7 w-7 text-cyan-400 animate-spin-slow" />
          <div className="text-left">
            <h1 className="text-lg font-black tracking-wider uppercase bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 bg-clip-text text-transparent m-0">
              Cosmic Sandbox Core
            </h1>
            <p className="text-[10px] text-slate-400 font-mono m-0">Modular 8-Planet Mathematical Matrix</p>
          </div>
        </div>

        {/* HORIZONTAL SYSTEM COMMUNICATOR */}
        <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono max-w-full justify-center">
          {celestialPlanets.map((p) => (
            <button
              key={p.id}
              onClick={() => handlePlanetChange(p.id)}
              className={`px-3 py-1.5 rounded-lg font-bold capitalize transition-all cursor-pointer ${
                activePlanetId === p.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </header>

      {/* THREE-COLUMN LAYOUT DESK */}
      <main className="max-w-7xl mx-auto w-full p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 text-left">
        
        {/* INTERACTIVE GL STAGE VIEWPORT */}
        <div className="lg:col-span-8 bg-slate-900/20 border border-slate-800 rounded-3xl relative min-h-[500px] lg:min-h-0 flex flex-col justify-between p-6 overflow-hidden shadow-2xl">
          
          <div className="absolute top-4 left-4 bg-slate-950/90 px-3 py-1.5 rounded-full border border-slate-800 text-[11px] font-mono z-30 flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-indigo-400" />
            Telemetry Focus: <span className="text-cyan-400 font-bold uppercase">{selectedPlanet.name}</span>
          </div>

          {/* SOLAR GRAPHICS ENGINE */}
          <SolarSystemCanvas focusPlanetId={activePlanetId} />

          {/* DYNAMIC FOOTER DISPLAY */}
          {activeEvent && (
            <div className="mt-auto w-fit max-w-md z-30 bg-slate-950/90 border border-slate-800 p-4 rounded-xl backdrop-blur-sm shadow-xl">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-700 font-bold text-indigo-400 uppercase">
                {activeEvent.category} Marker
              </span>
              <h4 className="text-sm font-black text-slate-100 mt-1.5 m-0 flex items-center gap-2">
                <span>{activeEvent.sticker}</span> {activeEvent.title} ({activeEvent.year} AD)
              </h4>
              <p className="text-xs text-slate-400 mt-1 m-0 leading-relaxed">{activeEvent.description}</p>
            </div>
          )}
        </div>

        {/* REPLICATED SYSTEM ANALYTICS SIDEBAR */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* ORBIT READOUT DATA CARD */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs mb-3">
              <Compass className="h-4 w-4" /> COMPONENT DATA MODULE
            </div>
            <h3 className="text-base font-bold capitalize tracking-tight">{selectedPlanet.name} Analytics</h3>
            
            <div className="mt-4 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between p-2 bg-slate-950 rounded-lg border border-slate-900">
                <span className="text-slate-500">SCALED VISUAL RADIUS</span>
                <span className="text-slate-200 font-bold">{selectedPlanet.radius} Units</span>
              </div>
              <div className="flex justify-between p-2 bg-slate-950 rounded-lg border border-slate-900">
                <span className="text-slate-500">ORBIT RANGE FROM SUN</span>
                <span className="text-indigo-400 font-bold">{selectedPlanet.distance} AU Equivalent</span>
              </div>
              <div className="flex justify-between p-2 bg-slate-950 rounded-lg border border-slate-900">
                <span className="text-slate-500">SATELLITE SYSTEM COUNT</span>
                <span className="text-amber-400 font-bold">{selectedPlanet.moons?.length || 0} Moons</span>
              </div>
            </div>
          </div>

          {/* HISTORICAL TIMELINE TRAVERSE LOGS */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-amber-500 font-mono text-xs mb-2">
                <Layers className="h-4 w-4" /> LOG MATRIX
              </div>
              <h3 className="text-sm font-bold">Chronological Logs</h3>
            </div>

            <div className="space-y-2 my-4 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin">
              {selectedPlanet.timeline?.map((evt, idx) => (
                <div
                  key={idx}
                  onClick={() => setTimelineIdx(idx)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex justify-between items-center ${
                    idx === timelineIdx ? 'bg-indigo-950/60 border-indigo-500 shadow-md' : 'bg-slate-950/70 border-slate-900 hover:border-slate-800'
                  }`}
                >
                  <div className="truncate pr-2">
                    <span className="font-mono text-[10px] text-indigo-400 block">{evt.year} AD</span>
                    <span className="font-bold text-slate-200 truncate block">{evt.title}</span>
                  </div>
                  <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${idx === timelineIdx ? 'text-indigo-400 translate-x-0.5' : 'text-slate-600'}`} />
                </div>
              ))}
              {(!selectedPlanet.timeline || selectedPlanet.timeline.length === 0) && (
                <p className="text-xs text-slate-500 font-mono text-center my-6">No historical data recorded for this sector.</p>
              )}
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 text-[11px] text-slate-400 leading-relaxed">
              💡 **Engine Navigation Pro-Tip:** Drag your mouse inside the space viewport window to tilt, look beneath the orbital horizons, or use your scroll wheel to see all 8 planets aligned perfectly at once.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}