import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CameraTracker({ selectedPlanet, viewMode, planetRefs }) {
  const { camera } = useThree();
  const isFirstTarget = useRef(true);

  useEffect(() => {
    isFirstTarget.current = true;
  }, [selectedPlanet]);

  useFrame((state) => {
    if (viewMode !== 'focus' || !selectedPlanet || !planetRefs?.current) return;

    const planetMesh = planetRefs.current[selectedPlanet.id];
    if (!planetMesh) return;

    const targetPos = new THREE.Vector3();
    planetMesh.getWorldPosition(targetPos);

    const controls = state.controls;

    if (controls) {
      controls.target.lerp(targetPos, 0.05);

      if (isFirstTarget.current) {
        const tightPadding = (selectedPlanet.radius * 3.5) + 12;

        const idealCameraPos = new THREE.Vector3(
          targetPos.x,
          targetPos.y + (tightPadding * 0.3),
          targetPos.z + tightPadding
        );

        camera.position.lerp(idealCameraPos, 0.05);

        if (camera.position.distanceTo(idealCameraPos) < 1.0) {
          isFirstTarget.current = false;
        }
      }

      controls.update();
    }
  });

  return null;
}
