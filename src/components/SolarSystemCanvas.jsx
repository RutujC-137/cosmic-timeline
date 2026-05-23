import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { SunEngine, AsteroidBeltEngine, PlanetGenerator } from './PlanetaryBodies';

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

  useFrame(() => {
    if (!active) return;

    const speed = 0.3;
    const moveVector = new THREE.Vector3();

    if (keysPressed.current['w']) moveVector.z -= speed;
    if (keysPressed.current['s']) moveVector.z += speed;
    if (keysPressed.current['a']) moveVector.x -= speed;
    if (keysPressed.current['d']) moveVector.x += speed;

    moveVector.applyQuaternion(camera.quaternion);
    camera.position.add(moveVector);
  });

  return null;
}

function CameraTracker({ selectedPlanetId, planetRefs, mode }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  useFrame(() => {
    if (mode === 'freeview') return;

    if (!selectedPlanetId || !planetRefs.current || !planetRefs.current[selectedPlanetId]) return;

    const targetPlanetPos = planetRefs.current[selectedPlanetId];
    const targetOffset = new THREE.Vector3(
      targetPlanetPos.x + 5,
      targetPlanetPos.y + 3,
      targetPlanetPos.z + 5
    );

    camera.position.lerp(targetOffset, 0.05);

    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetPlanetPos, 0.05);
      controlsRef.current.update();
    }
  });

  return mode === 'focus' ? (
    <OrbitControls ref={controlsRef} enableDamping dampingFactor={0.05} maxDistance={150} minDistance={2} />
  ) : null;
}

export default function SolarSystemCanvas({ celestialPlanets, onHover, hoveredEntity, selectedPlanet, mode }) {
  const planetRefs = useRef({});

  return (
    <div className="w-full h-full relative bg-black">
      <Canvas
        shadows
        camera={{ position: [0, 25, 45], fov: 45 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#000000']} />
        <Stars radius={140} depth={40} count={1200} factor={4} saturation={0} fade speed={0.5} />

        <SunEngine />
        <AsteroidBeltEngine />

        <PlanetGenerator
          planets={celestialPlanets}
          onHover={onHover}
          hoveredEntity={hoveredEntity}
          planetRefs={planetRefs}
        />

        <FreeviewFlightController active={mode === 'freeview'} />

        <CameraTracker
          selectedPlanetId={selectedPlanet?.id}
          planetRefs={planetRefs}
          mode={mode}
        />
      </Canvas>
    </div>
  );
}
