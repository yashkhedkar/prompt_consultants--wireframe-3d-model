'use client';

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function InitialCameraAnimation() {
  const { camera } = useThree();
  const animationProgress = useRef(0);
  const isAnimating = useRef(true);
  const hasStarted = useRef(false);

  useEffect(() => {
    // Set initial camera position (far back)
    camera.position.set(8, 3, 25);
    hasStarted.current = true;
  }, [camera]);

  useFrame((state, delta) => {
    if (!isAnimating.current || !hasStarted.current) return;

    // Animate over 2.5 seconds
    animationProgress.current += delta / 2.5;

    if (animationProgress.current >= 1) {
      animationProgress.current = 1;
      isAnimating.current = false;
    }

    // Ease-out cubic function for smooth deceleration
    const easeProgress = 1 - Math.pow(1 - animationProgress.current, 3);

    // Interpolate from far position (8, 3, 25) to final position (8, 3, 8)
    const startZ = 25;
    const endZ = 8;
    const currentZ = startZ + (endZ - startZ) * easeProgress;

    camera.position.z = currentZ;
    camera.lookAt(0, 0, 0);
  });

  return null;
}
