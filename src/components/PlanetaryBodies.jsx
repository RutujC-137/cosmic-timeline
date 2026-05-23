import React, { useState, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

function SafeTextureMesh({ textureUrl, radius, defaultColor }) {
  const [texture, setTexture] = useState(null);
  const materialRef = useRef();

  useEffect(() => {
    if (!textureUrl) return;
    const loader = new THREE.TextureLoader();
    let isMounted = true;

    loader.load(
      textureUrl,
      (loadedTexture) => {
        if (!isMounted) return;
        loadedTexture.colorSpace = THREE.SRGBColorSpace;
        loadedTexture.wrapS = THREE.RepeatWrapping;
        loadedTexture.wrapT = THREE.ClampToEdgeWrapping;
        loadedTexture.needsUpdate = true;
        setTexture(loadedTexture);
      },
      undefined,
      (err) => console.error(`Failed to load texture at ${textureUrl}`, err)
    );

    return () => {
      isMounted = false;
      if (texture) texture.dispose();
    };
  }, [textureUrl]);

  return (
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[radius, 64, 64]} />
      {texture ? (
        <meshStandardMaterial
          ref={materialRef}
          map={texture}
          emissiveMap={texture}
          emissive={new THREE.Color('#ffffff')}
          emissiveIntensity={0.5}
          roughness={0.8}
          metalness={0.1}
        />
      ) : (
        <meshStandardMaterial
          ref={materialRef}
          color={defaultColor}
          emissive={defaultColor}
          emissiveIntensity={0.2}
          roughness={0.6}
          metalness={0.1}
        />
      )}
    </mesh>
  );
}

export function SunEngine() {
  const sunRef = useRef();
  useFrame(() => {
    if (sunRef.current) sunRef.current.rotation.y += 0.001;
  });

  return (
    <group>
      <ambientLight intensity={1.5} />
      <pointLight intensity={3.0} distance={500} decay={0} castShadow />
      <mesh ref={sunRef}>
        <sphereGeometry args={[2.2, 64, 64]} />
        <meshBasicMaterial color="#f59e0b" toneMapped={false} />
      </mesh>
    </group>
  );
}

export function AsteroidBeltEngine() {
  const beltRef = useRef();
  const count = 400;

  const asteroids = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const radius = 12.0 + Math.random() * 3.0;
      const angle = Math.random() * Math.PI * 2;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      const y = (Math.random() - 0.5) * 0.2;
      const scale = 0.02 + Math.random() * 0.04;
      arr.push({ position: [x, y, z], scale });
    }
    return arr;
  }, []);

  useFrame(() => {
    if (beltRef.current) beltRef.current.rotation.y += 0.0002;
  });

  return (
    <group ref={beltRef}>
      {asteroids.map((ast, i) => (
        <mesh key={i} position={ast.position}>
          <boxGeometry args={[ast.scale, ast.scale, ast.scale]} />
          <meshStandardMaterial color="#4b5563" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function MoonEngine({ moonData, index }) {
  const moonRef = useRef();
  const angleRef = useRef(index * (Math.PI / 2));

  useFrame(() => {
    if (!moonRef.current) return;
    angleRef.current += moonData.speed || 0.02;
    moonRef.current.position.x = Math.cos(angleRef.current) * moonData.offset;
    moonRef.current.position.z = Math.sin(angleRef.current) * moonData.offset;
  });

  return (
    <mesh ref={moonRef}>
      <sphereGeometry args={[moonData.radius, 32, 32]} />
      <meshStandardMaterial color="#64748b" roughness={0.8} />
    </mesh>
  );
}

export function PlanetNode({ data, onHover, hoveredEntity, planetRefs }) {
  const orbitRef = useRef();
  const bodyRef = useRef();
  const currentAngle = useRef(Math.random() * Math.PI * 2);

  useFrame(() => {
    if (!orbitRef.current || !bodyRef.current) return;

    currentAngle.current += data.speed;
    const x = Math.cos(currentAngle.current) * data.distance;
    const z = Math.sin(currentAngle.current) * data.distance;

    orbitRef.current.position.set(x, 0, z);
    bodyRef.current.rotation.y += 0.005;

    if (planetRefs && planetRefs.current) {
      const worldPosition = new THREE.Vector3();
      bodyRef.current.getWorldPosition(worldPosition);
      planetRefs.current[data.id] = worldPosition;
    }
  });

  const isHovered = hoveredEntity?.id === data.id;

  return (
    <group ref={orbitRef}>
      <group
        ref={bodyRef}
        onPointerOver={(e) => { e.stopPropagation(); onHover(data); }}
        onPointerOut={(e) => { e.stopPropagation(); onHover(null); }}
      >
        <SafeTextureMesh textureUrl={data.texture} radius={data.radius} defaultColor={data.color} />

        {data.hasRings && (
          <mesh rotation={[Math.PI / 2.1, 0, 0]}>
            <ringGeometry args={[data.radius * 1.4, data.radius * 2.6, 64]} />
            <meshStandardMaterial color="#334155" opacity={0.4} transparent side={THREE.DoubleSide} />
          </mesh>
        )}

        {data.moons?.map((moon, idx) => (
          <MoonEngine key={idx} moonData={moon} index={idx} />
        ))}

        {isHovered && (
          <Html distanceFactor={15} position={[0, data.radius + 1.5, 0]} center={true}>
            <div className="w-64 bg-slate-950/90 border border-slate-800 text-slate-100 p-4 rounded-xl shadow-2xl backdrop-blur-md pointer-events-none font-sans select-none">
              <div className="flex items-baseline justify-between border-b border-slate-800 pb-1.5 mb-2">
                <h4 className="text-lg font-black text-white tracking-tight">{data.name}</h4>
                <span className="text-[9px] font-mono text-blue-400 font-bold uppercase">{data.info.type}</span>
              </div>
              <div className="space-y-1 text-[11px] font-mono">
                <div className="flex justify-between"><span className="text-slate-500">DIAMETER:</span> <span className="text-slate-300">{data.info.diameter}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">TEMP:</span> <span className="text-slate-300">{data.info.temp}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">GRAVITY:</span> <span className="text-slate-300">{data.info.gravity}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">MASS:</span> <span className="text-slate-300 truncate max-w-[120px]">{data.info.mass}</span></div>
                <div className="flex justify-between border-t border-slate-900 pt-1 mt-1 text-amber-400">
                  <span>MOONS COUNT:</span> <span>{data.moons?.length || 0}</span>
                </div>
              </div>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

export function PlanetGenerator({ planets, onHover, hoveredEntity, planetRefs }) {
  return (
    <>
      {planets.map((planet) => (
        <PlanetNode key={planet.id} data={planet} onHover={onHover} hoveredEntity={hoveredEntity} planetRefs={planetRefs} />
      ))}
    </>
  );
}
