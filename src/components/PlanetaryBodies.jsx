import React, { useState, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export function SafeTextureMesh({ textureUrl, radius, defaultColor, isSun = false }) {
  const [texture, setTexture] = useState(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    if (!textureUrl) {
      setHasLoaded(true);
      return;
    }
    const loader = new THREE.TextureLoader();
    let isMounted = true;
    loader.load(
      textureUrl,
      (loadedTexture) => {
        if (!isMounted) return;
        loadedTexture.colorSpace = THREE.SRGBColorSpace;
        loadedTexture.anisotropy = 16;
        setTexture(loadedTexture);
        setHasLoaded(true);
      },
      undefined,
      () => { if (isMounted) setHasLoaded(true); }
    );
    return () => { isMounted = false; };
  }, [textureUrl]);

  if (!hasLoaded) {
    return (
      <mesh>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshBasicMaterial color={defaultColor || '#ffffff'} wireframe />
      </mesh>
    );
  }

  if (isSun) {
    return (
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshBasicMaterial map={texture || undefined} color={texture ? '#ffffff' : defaultColor} />
      </mesh>
    );
  }

  return (
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[radius, 64, 64]} />
      {texture ? (
        <meshStandardMaterial
          map={texture}
          roughness={0.9}
          metalness={0.0}
          emissiveMap={texture}
          emissive={new THREE.Color('#ffffff')}
          emissiveIntensity={0.02}
        />
      ) : (
        <meshBasicMaterial color={defaultColor || '#ff00ff'} />
      )}
    </mesh>
  );
}

export function SunMesh({ sunData }) {
  const sunRef = useRef();

  useFrame(() => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group ref={sunRef}>
      <SafeTextureMesh
        textureUrl={sunData?.textureUrl || '/textures/sunmap.jpg'}
        radius={6.0}
        defaultColor="#ffaa00"
        isSun={true}
      />
    </group>
  );
}

export function PlanetNode({ planet, selectedPlanet, planetRefs }) {
  const orbitGroupRef = useRef();
  const rotationMeshRef = useRef();
  const moonGroupRefs = useRef({});

  const isFocused = selectedPlanet?.id === planet.id;

  useEffect(() => {
    if (planetRefs && orbitGroupRef.current) {
      planetRefs.current[planet.id] = orbitGroupRef.current;
    }
    return () => {
      if (planetRefs && planetRefs.current) {
        delete planetRefs.current[planet.id];
      }
    };
  }, [planet.id, planetRefs]);

  useFrame((state) => {
    const speedModifier = isFocused ? 0.05 : 1;
    const time = state.clock.getElapsedTime() * (planet.speed || 0.01) * 2 * speedModifier;

    if (orbitGroupRef.current) {
      const currentDistance = planet.distance || 50;
      orbitGroupRef.current.position.x = Math.cos(time) * currentDistance;
      orbitGroupRef.current.position.z = Math.sin(time) * currentDistance;
    }

    if (rotationMeshRef.current) {
      const rotationSpeed = planet.id === 'jupiter' || planet.id === 'saturn' ? 0.02 : 0.005;
      rotationMeshRef.current.rotation.y += rotationSpeed * speedModifier;
    }

    if (planet.subMoons && planet.subMoons.length > 0) {
      planet.subMoons.forEach((moon) => {
        const moonMesh = moonGroupRefs.current[moon.name];
        if (moonMesh) {
          const moonTime = state.clock.getElapsedTime() * (moon.speed || 0.04) * 2 * speedModifier;
          const moonDist = moon.distance || 5;
          moonMesh.position.x = Math.cos(moonTime) * moonDist;
          moonMesh.position.z = Math.sin(moonTime) * moonDist;
          moonMesh.rotation.y += 0.01;
        }
      });
    }
  });

  const getAxialTilt = (id) => {
    switch (id) {
      case 'earth': return 0.41;
      case 'mars':  return 0.44;
      case 'uranus': return 1.70;
      default:      return 0.1;
    }
  };

  return (
    <group ref={orbitGroupRef} name={planet.id}>
      <group rotation={[0, 0, getAxialTilt(planet.id)]}>
        <group ref={rotationMeshRef}>
          <SafeTextureMesh
            textureUrl={planet.textureUrl}
            radius={planet.radius}
            defaultColor={planet.defaultColor}
          />
        </group>

        {planet.hasRings && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[planet.radius * 1.4, planet.radius * 2.5, 64]} />
            <meshStandardMaterial color="#b59469" side={THREE.DoubleSide} transparent opacity={0.5} roughness={0.8} />
          </mesh>
        )}
      </group>

      {planet.subMoons?.map((moon) => (
        <group
          key={moon.name}
          ref={(el) => { if (el) moonGroupRefs.current[moon.name] = el; }}
        >
          <SafeTextureMesh
            textureUrl={moon.textureUrl}
            radius={moon.radius}
            defaultColor={moon.defaultColor}
          />
        </group>
      ))}

      {isFocused && (
        <Html distanceFactor={planet.radius * 8 + 40} position={[0, planet.radius * 1.8, 0]} center>
          <div className="bg-slate-950/90 border border-blue-500/40 backdrop-blur-md text-white rounded-lg p-4 shadow-2xl w-64 select-none pointer-events-auto">
            <div className="flex justify-between items-center border-b border-slate-800 pb-1.5 mb-2">
              <h3 className="font-bold text-blue-400 tracking-wide text-sm uppercase">{planet.name}</h3>
              <span className="text-[10px] bg-blue-950 text-blue-300 px-1.5 py-0.5 rounded border border-blue-800/60 font-mono">
                {planet.type}
              </span>
            </div>

            <div className="space-y-1 text-xs font-mono">
              <div className="flex justify-between"><span className="text-slate-400">Diameter:</span> <span className="text-slate-200">{planet.diameter}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Temperature:</span> <span className="text-slate-200">{planet.temp}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Moons Count:</span> <span className="text-blue-400 font-bold">{planet.moons}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Orbit Radius:</span> <span className="text-slate-200">{planet.distance} AU</span></div>
            </div>

            <p className="text-[11px] text-slate-400 mt-2.5 pt-2 border-t border-slate-900 italic leading-relaxed">
              {planet.info}
            </p>
          </div>
        </Html>
      )}
    </group>
  );
}

export default function PlanetaryBodies({ celestialPlanets, sunData, selectedPlanet, planetRefs }) {
  return (
    <group>
      <SunMesh sunData={sunData} />
      {celestialPlanets?.map((planet) => (
        <PlanetNode key={planet.id} planet={planet} selectedPlanet={selectedPlanet} planetRefs={planetRefs} />
      ))}
    </group>
  );
}
