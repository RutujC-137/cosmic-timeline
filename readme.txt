Cosmic Chronology Simulator
===========================

An interactive 3D solar system sandbox built with React, Three.js (via
@react-three/fiber), and Tailwind CSS. Explore the Sun and 8 planets in
real-time with a historical timeline, dual camera modes, and a glassmorphic
UI overlay.

Features
--------
- 8 planets + Sun rendered with high-res texture maps, axial tilts, and
  ring geometry (Saturn)
- Moons orbit their parent planets with independent speeds (Earth's Moon,
  Mars' Phobos/Deimos, etc.)
- Dual camera modes: Focus (smooth lerp tracking a selected body) and
  Freeview (WASD flight + OrbitControls mouse look)
- Historical timeline (-10,000 BCE to 2026 CE) with milestone autofocus
  that snaps the camera to relevant bodies
- Glassmorphic UI: translucent panels, backdrop blur, mono-spaced
  typography
- Fault-tolerant textures: wireframe sphere during load,
  meshBasicMaterial fallback if texture fails
- Ambient deep-space audio streamed from SoundHelix, pitch-shifted to
  0.85x for a drifting feel
- Canvas-level lighting: ambient (0.4), point light at Sun origin (8.0),
  directional (0.6)

Tech Stack
----------
Framework: React 19
3D Engine: Three.js + @react-three/fiber
Drei Helpers: OrbitControls, Html, Stars
Styling: Tailwind CSS v4
Build: Vite 8

Project Structure
-----------------
src/
  App.jsx                           Root layout: navbar, timeline, audio, canvas
  components/
    SolarSystemCanvas.jsx           Canvas wrapper, lights, controls, camera logic
    PlanetaryBodies.jsx             SafeTextureMesh, SunMesh, PlanetNode, moons
    CameraTracker.jsx               Focus-mode camera lerp + first-target snap
  config/
    celestialData.js                Planet data, sun data, timeline milestones
public/
  textures/                         9 local texture maps (jpeg)

Getting Started
---------------
npm install
npm run dev          (opens at http://127.0.0.1:3000/)
npm run build        (production build)

Controls
--------
Select planet           Click nav bar buttons
Toggle camera mode      Click "Unlock Camera" / "Snap to Earth Focus"
Freeview movement       W / A / S + D (hold)
Freeview look           Mouse drag
Timeline scrub          Drag slider across bottom panel
Jump to milestone       Click milestone buttons below slider
Toggle audio            Click "ACTIVATE DEEP CHILL LOOP" button

Data
----
All celestial data lives in src/config/celestialData.js. Each planet
specifies:
  textureUrl       local path under /textures/
  defaultColor     fallback color when texture is unavailable
  distance         orbital radius (AU scale)
  speed            orbital speed multiplier
  radius           render size
  diameter         display diameter string
  temp             display temperature string
  type             planet classification
  info             short description shown in detail card
  subMoons[]       array of moon configs with their own texture, radius,
                   distance, speed
  events[]         milestones associated with the body
