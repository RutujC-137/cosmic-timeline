import React, { useState } from 'react';
import SolarSystemCanvas from './components/SolarSystemCanvas';
import { celestialPlanets, sunData, timelineMilestones } from './config/celestialData';

let globalSpaceMusic = null;

export default function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(celestialPlanets[2]);
  const [viewMode, setViewMode] = useState('focus');
  const [hoveredEntity, setHoveredEntity] = useState(null);
  const [currentYear, setCurrentYear] = useState(2026);
  const [audioActive, setAudioActive] = useState(false);

  const initAudioEngine = () => {
    if (globalSpaceMusic) {
      if (globalSpaceMusic.paused) {
        globalSpaceMusic.play().then(() => setAudioActive(true));
      } else {
        globalSpaceMusic.pause();
        setAudioActive(false);
      }
      return;
    }

    const slowSpaceUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3";

    globalSpaceMusic = new Audio(slowSpaceUrl);
    globalSpaceMusic.loop = true;
    globalSpaceMusic.volume = 0.25;
    globalSpaceMusic.playbackRate = 0.85;

    globalSpaceMusic.play()
      .then(() => {
        setAudioActive(true);
      })
      .catch((err) => {
        console.warn("Audio autoplay blocked by browser safety protocols:", err);
      });
  };

  const exitToFocus = (planet) => {
    const targetPlanet = planet || sunData;
    setSelectedPlanet(targetPlanet);
    setViewMode('focus');
  };

  const handleMilestoneClick = (milestone) => {
    setCurrentYear(milestone.year);
    if (milestone.targetId === 'sun') {
      exitToFocus(sunData);
    } else {
      const match = celestialPlanets.find(p => p.id === milestone.targetId);
      exitToFocus(match || sunData);
    }
  };

  const formatYearLabel = (yr) => {
    if (yr < 0) return `${Math.abs(yr).toLocaleString()} BCE`;
    return `${yr} CE`;
  };

  return (
    <div className="w-screen h-screen relative bg-black text-slate-100 font-sans overflow-hidden select-none">

      <header className="absolute top-0 left-0 right-0 z-10 p-6 flex justify-between items-center bg-gradient-to-b from-black via-black/40 to-transparent">
        <div>
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${viewMode === 'focus' ? 'bg-blue-500' : 'bg-emerald-500 animate-pulse'}`} />
            <h1 className="text-base font-black tracking-widest uppercase text-slate-200 font-mono">
              COSMIC CHRONOLOGY <span className="text-blue-500 font-normal">SIMULATOR</span>
            </h1>
          </div>
          <p className="text-[9px] tracking-widest text-slate-400 font-mono mt-0.5 uppercase">
            Current Era Target: <span className="text-white font-bold">{formatYearLabel(currentYear)}</span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={initAudioEngine}
            className={`text-[9px] font-mono font-bold tracking-wider px-2 py-1 rounded transition-all ${
              audioActive
                ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/30'
                : 'text-amber-400 bg-amber-500/10 border border-amber-500/30 animate-pulse'
            }`}
          >
            {audioActive ? '🎵 SLOW COLD SPACE AMBIENT' : '🔈 ACTIVATE DEEP CHILL LOOP'}
          </button>

          <nav className="flex gap-1 bg-black/60 p-1 rounded-lg border border-slate-900 backdrop-blur-sm items-center">
            <button onClick={() => exitToFocus(sunData)} className={`px-2.5 py-1 text-[11px] font-mono font-bold uppercase rounded ${viewMode === 'focus' && selectedPlanet?.id === 'sun' ? 'bg-amber-500 text-black' : 'text-amber-400 hover:bg-slate-900'}`}>☀️ Sun</button>
            <div className="w-[1px] h-3 bg-slate-900 mx-1" />
            {celestialPlanets.map((p) => (
              <button key={p.id} onClick={() => exitToFocus(p)} className={`px-2.5 py-1 text-[11px] font-mono font-bold uppercase rounded transition-all ${viewMode === 'focus' && selectedPlanet?.id === p.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}>{p.name}</button>
            ))}
          </nav>
        </div>
      </header>

      <div className="absolute top-24 left-6 z-20 flex flex-col gap-2">
        {viewMode === 'focus' ? (
          <button onClick={() => setViewMode('freeview')} className="px-4 py-2 bg-slate-950/60 border border-slate-900 text-slate-400 font-mono text-[10px] tracking-wider uppercase rounded hover:text-white transition-all backdrop-blur-sm">🚀 Unlock Camera (Freeview)</button>
        ) : (
          <button onClick={() => exitToFocus(celestialPlanets[2])} className="px-4 py-2 bg-blue-600/90 text-white font-mono text-[10px] tracking-wider uppercase rounded shadow-lg shadow-blue-600/10 backdrop-blur-sm">🎯 Snap to Earth Focus</button>
        )}
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-2xl px-6">
        <div className="bg-slate-950/40 border border-slate-900/60 rounded-xl p-4 shadow-2xl backdrop-blur-xl flex flex-col gap-3">

          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono font-bold text-slate-600">-10K BCE</span>
            <input
              type="range"
              min="-10000"
              max="2026"
              step="1"
              value={currentYear}
              onChange={(e) => setCurrentYear(parseInt(e.target.value))}
              className="flex-1 h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-blue-500 opacity-60 hover:opacity-90 transition-opacity"
            />
            <span className="text-[10px] font-mono font-bold text-slate-600">2026 CE</span>
          </div>

          <div className="flex justify-between border-t border-slate-900/40 pt-2.5">
            {timelineMilestones.map((ms, idx) => (
              <button
                key={idx}
                onClick={() => handleMilestoneClick(ms)}
                className={`flex flex-col items-center gap-0.5 group transition-all ${currentYear >= ms.year ? 'opacity-100' : 'opacity-30 hover:opacity-80'}`}
              >
                <div className={`w-1.5 h-1.5 rounded-full transition-all ${currentYear === ms.year ? 'bg-blue-500 scale-125 shadow-md shadow-blue-500' : 'bg-slate-700 group-hover:bg-slate-500'}`} />
                <span className="text-[8px] font-mono font-bold tracking-tighter text-slate-400 group-hover:text-blue-400 mt-0.5">{ms.label}</span>
                <span className="text-[7px] font-mono font-black text-slate-600 group-hover:text-slate-500">{ms.year < 0 ? `${Math.abs(ms.year / 1000)}k BCE` : `'${String(ms.year).slice(-2)}`}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full h-full">
        <SolarSystemCanvas
          celestialPlanets={celestialPlanets}
          sunData={sunData}
          selectedPlanet={viewMode === 'focus' ? selectedPlanet : null}
          mode={viewMode}
        />
      </div>
    </div>
  );
}
