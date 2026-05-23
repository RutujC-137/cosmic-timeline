// src/components/SolarSystemCanvas.jsx
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { SunEngine, AsteroidBeltEngine, PlanetGenerator } from './PlanetaryBodies';
import { celestialPlanets } from '../config/celestialData';

export default function SolarSystemCanvas({ focusPlanetId }) {
  // Find current active positioning array
  const currentFocus = celestialPlanets.find(p => p.id === focusPlanetId) || celestialPlanets[2];

  // Adjust optimal camera workspace distances depending on targeted planet scale
  const targetX = currentFocus.distance;
  const cameraPosition = [targetX, currentFocus.radius + 2, currentFocus.radius + 3.8];

  return (
    <div className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: cameraPosition, fov: 50 }} shadows>
        <ambientLight intensity={0.25} />
        <directionalLight position={[10, 20, 10]} intensity={0.4} />
        <Stars radius={200} depth={50} count={2000} factor={4} saturation={0.4} fade speed={0.8} />
        
        <Suspense fallback={null}>
          <SunEngine />
          <AsteroidBeltEngine count={400} />
          
          {celestialPlanets.map((planet) => (
            <PlanetGenerator key={planet.id} config={planet} />
          ))}
        </Suspense>

        <OrbitControls 
          enableZoom={true} 
          enablePan={true}
          maxDistance={45}
          minDistance={1.5}
          target={[targetX, 0, 0]} 
          makeDefault
        />
      </Canvas>
    </div>
  );
}