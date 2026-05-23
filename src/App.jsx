import React, { useState } from 'react';
import SolarSystemCanvas from './components/SolarSystemCanvas';
import { celestialPlanets, sunData } from './config/celestialData';

export default function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(celestialPlanets[2]);
  const [viewMode, setViewMode] = useState('focus');
  const [hoveredEntity, setHoveredEntity] = useState(null);

  const enterFreeview = () => {
    setViewMode('freeview');
  };

  const exitToFocus = (planet) => {
    setSelectedPlanet(planet);
    setViewMode('focus');
  };

  return (
    <div className="w-screen h-screen relative bg-black text-slate-100 font-sans overflow-hidden select-none">

      <header className="absolute top-0 left-0 right-0 z-10 p-6 flex justify-between items-center bg-gradient-to-b from-black via-black/40 to-transparent">
        <div>
          <div className="flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full ${viewMode === 'focus' ? 'bg-blue-500' : 'bg-emerald-500 animate-pulse'}`} />
            <h1 className="text-lg font-black tracking-widest uppercase text-slate-200">
              Cosmic Sandbox <span className="text-blue-500 font-normal">Simulation</span>
            </h1>
          </div>
          <p className="text-[10px] tracking-widest text-slate-400 font-mono mt-0.5">
            {viewMode === 'focus' ? '🎯 TRACKING MODE' : '🚀 FREEVIEW FLIGHT'}
          </p>
        </div>

        <nav className="flex gap-1 bg-black/80 p-1 rounded-lg border border-slate-900 backdrop-blur-md items-center">
          <button
            onClick={() => exitToFocus(sunData)}
            className={`px-3 py-1 text-xs font-mono font-bold uppercase rounded transition-all ${
              viewMode === 'focus' && selectedPlanet?.id === 'sun'
                ? 'bg-amber-500 text-black'
                : 'text-amber-400 hover:bg-slate-900'
            }`}
          >
            ☀️ Sun
          </button>
          <div className="w-[1px] h-3 bg-slate-900 mx-1" />
          {celestialPlanets.map((p) => (
            <button
              key={p.id}
              onClick={() => exitToFocus(p)}
              className={`px-3 py-1 text-xs font-mono font-bold uppercase rounded transition-all ${
                viewMode === 'focus' && selectedPlanet?.id === p.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {p.name}
            </button>
          ))}
        </nav>
      </header>

      {viewMode === 'focus' ? (
        <button
          onClick={enterFreeview}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 px-6 py-2.5 bg-slate-950 border border-slate-800 text-slate-300 font-mono text-xs tracking-widest uppercase rounded-lg shadow-2xl hover:bg-slate-900 transition-all"
        >
          🚀 Enter Freeview (Manual Flight)
        </button>
      ) : (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 w-full max-w-xs">
          <div className="bg-black/90 text-center px-4 py-2 border border-slate-900 rounded-md font-mono text-[10px] text-emerald-400 backdrop-blur-md">
            Flight Active: Use <span className="text-white font-bold">W A S D</span> keys to fly freely through space
          </div>
          <button
            onClick={() => exitToFocus(celestialPlanets[2])}
            className="px-6 py-2.5 bg-blue-600 text-white font-mono text-xs tracking-widest uppercase rounded-lg shadow-2xl hover:bg-blue-500 transition-all"
          >
            🎯 Snap Back to Earth Focus
          </button>
        </div>
      )}

      <div className="w-full h-full">
        <SolarSystemCanvas
          celestialPlanets={celestialPlanets}
          onHover={setHoveredEntity}
          hoveredEntity={hoveredEntity}
          selectedPlanet={viewMode === 'focus' ? selectedPlanet : null}
          mode={viewMode}
        />
      </div>
    </div>
  );
}
