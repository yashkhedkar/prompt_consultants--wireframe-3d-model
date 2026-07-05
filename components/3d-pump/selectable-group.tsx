import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, RootState } from '@react-three/fiber';

interface SelectableGroupProps {
  children: React.ReactNode;
  name: string;
  selectedName: string | null;
  basePosition: [number, number, number];
  explodedPosition?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  isExploded?: boolean;
  explosionDelay?: number;
  onClick?: (e: any) => void;
  onPointerOver?: (e: any) => void;
  onPointerOut?: (e: any) => void;
}

export function SelectableGroup({ 
  children, 
  name, 
  selectedName, 
  basePosition, 
  explodedPosition, 
  rotation = [0, 0, 0], 
  scale = 1,
  isExploded = false,
  explosionDelay = 0,
  onClick,
  onPointerOver,
  onPointerOut
}: SelectableGroupProps) {
  const ref = useRef<THREE.Group>(null);
  const targetVec = useRef(new THREE.Vector3(...basePosition));
  
  // Update target position when state changes
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (isExploded && explodedPosition) {
      // Delay the start of the movement for explosion (outward)
      // Inner components move first, outer components move later
      timeout = setTimeout(() => {
        targetVec.current.set(...explodedPosition);
      }, explosionDelay);
    } else {
      // Reverse delay for collapse animation (inward)
      // Inner components (higher explosionDelay) should move FIRST (no delay)
      // Outer components (lower explosionDelay) should move LAST (with delay)
      // We invert the delay: maxDelay - currentDelay
      const maxDelay = 1100; // Maximum delay used in the component (500 + 12*50 = 1100)
      const collapseDelay = (maxDelay - explosionDelay) * 0.5; // Inverted delay
      timeout = setTimeout(() => {
        targetVec.current.set(...basePosition);
      }, collapseDelay);
    }

    return () => clearTimeout(timeout);
  }, [isExploded, explodedPosition, basePosition, explosionDelay]);

  // Smoothly animate to target position
  useFrame((state: RootState, delta: number) => {
    if (ref.current) {
      // Use a lower lerp factor for slower, smoother movement
      // 2.5 * delta provides a nice ease-out animation
      ref.current.position.lerp(targetVec.current, 2.5 * delta);
    }
  });

  return (
    <group 
      ref={ref} 
      // Initialize at base position
      position={basePosition}
      rotation={rotation} 
      scale={scale} 
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      {children}
    </group>
  );
}
