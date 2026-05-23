import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import PlanetaryBodies from './PlanetaryBodies';
import CameraTracker from './CameraTracker';

function FreeviewFlightController({ active }) {
  const { camera } = useThree();
  const keysPressed = useRef({});

  useEffect(() => {
    if (!active) return;
    const handleKeyDown = (e) => { keysPressed.current[e.key.toLowerCase()] = true; };
    const handleKeyUp = (e) => { keysPressed.current[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [active]);

  useFrame((state) => {
    if (!active) return;
    const speed = 0.4;
    const moveVector = new THREE.Vector3();
    if (keysPressed.current['w']) moveVector.z -= speed;
    if (keysPressed.current['s']) moveVector.z += speed;
    if (keysPressed.current['a']) moveVector.x -= speed;
    if (keysPressed.current['d']) moveVector.x += speed;
    moveVector.applyQuaternion(camera.quaternion);
    camera.position.add(moveVector);
    const controls = state.controls;
    if (controls) {
      const lookDirection = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
      controls.target.copy(camera.position).add(lookDirection);
    }
  });

  return null;
}

export default function SolarSystemCanvas({ celestialPlanets, sunData, selectedPlanet, mode }) {
  const planetRefs = useRef({});

  return (
    <div className="w-full h-full relative bg-black">
      <Canvas shadows camera={{ position: [0, 180, 350], fov: 60, far: 10000 }}>
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.4} />
        <pointLight position={[0, 0, 0]} intensity={8.0} distance={2500} decay={1.2} castShadow />
        <directionalLight position={[100, 200, 100]} intensity={0.6} castShadow={false} />
        <Stars radius={140} depth={40} count={1000} factor={4} saturation={0} fade speed={0.2} />

        <PlanetaryBodies
          celestialPlanets={celestialPlanets}
          sunData={sunData}
          selectedPlanet={selectedPlanet}
          planetRefs={planetRefs}
        />

        <OrbitControls makeDefault enableDamping dampingFactor={0.05} maxDistance={2000} minDistance={5} />

        <FreeviewFlightController active={mode === 'freeview'} />

        <CameraTracker selectedPlanet={selectedPlanet} viewMode={mode} planetRefs={planetRefs} />
      </Canvas>
    </div>
  );
}
