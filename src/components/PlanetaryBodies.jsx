// src/components/PlanetaryBodies.jsx
import React, { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

// Global texture loading manager with robust fallback states
function TexturedSphere({ textureUrl, radius, defaultColor }) {
  try {
    const texture = useLoader(THREE.TextureLoader, textureUrl);
    return (
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshPhongMaterial map={texture} shininess={textureUrl.includes('earth') ? 20 : 0} />
      </mesh>
    );
  } catch (err) {
    return (
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial color={defaultColor} roughness={0.6} metalness={0.1} />
      </mesh>
    );
  }
}

// 1. THE CENTRAL STAR ENGINE
export function SunEngine() {
  const sunRef = useRef();
  useFrame((state, delta) => {
    if (sunRef.current) sunRef.current.rotation.y += delta * 0.015;
  });

  return (
    <group position={[0, 0, 0]} ref={sunRef}>
      <mesh>
        <sphereGeometry args={[2.0, 32, 32]} />
        <meshBasicMaterial color="#f59e0b" />
      </mesh>
      <pointLight intensity={3.5} distance={300} decay={1.0} castShadow />
    </group>
  );
}

// 2. THE DENSE ASTEROID BELT FIELDS
export function AsteroidBeltEngine({ count = 350 }) {
  const beltRef = useRef();
  const instances = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() * 0.15);
      const radius = 8.2 + Math.random() * 1.6; // Spans space between Mars & Jupiter perfectly
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (Math.random() - 0.5) * 0.3;
      data.push({ pos: [x, y, z], scale: 0.02 + Math.random() * 0.04 });
    }
    return data;
  }, [count]);

  useFrame((state, delta) => {
    if (beltRef.current) beltRef.current.rotation.y += delta * 0.008;
  });

  return (
    <group ref={beltRef}>
      {instances.map((ast, idx) => (
        <mesh key={idx} position={ast.pos}>
          <dodecahedronGeometry args={[ast.scale, 0]} />
          <meshStandardMaterial color="#52525b" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

// 3. MASTER PLANETARY UNIT GENERATOR
export function PlanetGenerator({ config }) {
  const orbitRef = useRef();
  const selfRef = useRef();

  useFrame((state, delta) => {
    // Orbital path track rotation around Sun anchor
    if (orbitRef.current) orbitRef.current.rotation.y += delta * config.speed;
    // Local planetary spin
    if (selfRef.current) selfRef.current.rotation.y += delta * 0.05;
  });

  return (
    <group ref={orbitRef}>
      {/* Orbit Guideline Track Profile */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[config.distance - 0.02, config.distance + 0.02, 64]} />
        <meshBasicMaterial color="#334155" side={THREE.DoubleSide} opacity={0.15} transparent />
      </mesh>

      {/* Relocated Planet Package */}
      <group position={[config.distance, 0, 0]}>
        <group ref={selfRef}>
          <TexturedSphere textureUrl={config.texture || ''} radius={config.radius} defaultColor={config.color} />
          
          {/* Saturn Ring Structures */}
          {config.hasRings && (
            <mesh rotation={[Math.PI / 2.3, 0, 0]}>
              <ringGeometry args={[config.radius * 1.4, config.radius * 2.3, 32]} />
              <meshStandardMaterial color="#b45309" side={THREE.DoubleSide} opacity={0.5} transparent roughness={0.6} />
            </mesh>
          )}
        </group>

        {/* Nested Satellite Moon Vectors */}
        {config.moons?.map((moon, mIdx) => (
          <MoonGroup key={mIdx} moon={moon} />
        ))}
      </group>
    </group>
  );
}

function MoonGroup({ moon }) {
  const moonOrbitRef = useRef();
  useFrame((state, delta) => {
    if (moonOrbitRef.current) moonOrbitRef.current.rotation.y += delta * moon.speed;
  });

  return (
    <group ref={moonOrbitRef}>
      <mesh position={[moon.offset, 0, 0]}>
        <sphereGeometry args={[moon.radius, 16, 16]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.8} />
      </mesh>
    </group>
  );
}