import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ModelEntranceAnimationProps {
  children: React.ReactNode;
}

export function ModelEntranceAnimation({ children }: ModelEntranceAnimationProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [finished, setFinished] = useState(false);
  const progress = useRef(0);

  useFrame((state, delta) => {
    if (finished || !groupRef.current) return;

    // Animate over 1.5 seconds
    progress.current += delta / 1.5;
    
    if (progress.current >= 1) {
      progress.current = 1;
      setFinished(true);
    }

    // Ease out cubic
    const ease = 1 - Math.pow(1 - progress.current, 3);
    
    // Move from background (z = -50) to current position (z = 0)
    const startZ = -50;
    const endZ = 0;
    const currentZ = startZ + (endZ - startZ) * ease;
    
    groupRef.current.position.z = currentZ;
  });

  return (
    <group ref={groupRef}>
      {children}
    </group>
  );
}
