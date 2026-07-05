import { useRef, useMemo } from "react";
import * as THREE from "three";
import { Edges } from "@react-three/drei";

interface MechanicalSealProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  exploded?: boolean;
  wireframe?: boolean;
  onPointerOver?: (e: any) => void;
  onPointerOut?: (e: any) => void;
  onClick?: (e: any) => void;
}

export function MechanicalSeal({ 
  position = [0, 0, 0], 
  rotation = [0, 0, 0], 
  scale = [1, 1, 1],
  exploded = false,
  wireframe = false,
  onPointerOver,
  onPointerOut,
  onClick
}: MechanicalSealProps) {
  const group = useRef<THREE.Group>(null);

  // Materials - Memoized for performance - Matching Boiler Feed Pump Color Scheme
  const chromeCasingMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc8d0d8, // Chrome casing - same as pump body
    metalness: 0.98,
    roughness: 0.12,
    envMapIntensity: 2.5,
    wireframe: wireframe
  }), [wireframe]);

  const flangeMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc8d0d8, // Flange material - same as pump flanges
    metalness: 0.98,
    roughness: 0.12,
    envMapIntensity: 2.5,
    wireframe: wireframe
  }), [wireframe]);

  const rubberMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x1a1a1a, // Black rubber for O-ring
    metalness: 0.1,
    roughness: 0.9,
    wireframe: wireframe
  }), [wireframe]);

  const darkMetalMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x2a2a2a, // Dark metal for sleeve
    metalness: 0.8,
    roughness: 0.4,
    wireframe: wireframe
  }), [wireframe]);

  // Explosion factor (0 to 1)
  // If exploded is true, we animate or set a fixed explosion distance
  const explosionFactor = exploded ? 1 : 0;

  return (
    <group 
      ref={group} 
      position={position} 
      rotation={rotation} 
      scale={scale}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      onClick={onClick}
    >
      {/* Part 2: Housing Flange - Stationary */}
      <group position={[0, 0, -0.2 * explosionFactor]}>
        {/* Main Housing Body */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={chromeCasingMaterial} castShadow receiveShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.15, 32]} />
        </mesh>
        {/* Inner dark circle */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.08]} material={darkMetalMaterial}>
          <circleGeometry args={[0.25, 32]} />
        </mesh>
      </group>

      {/* Part 3: Main Flange Cartridge - Rotating Element */}
      <group position={[0, 0, 0.1 * explosionFactor]}>
        {/* Main Body */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={flangeMaterial} castShadow receiveShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.25, 32]} />
        </mesh>
        {/* Front Flange Detail */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.1]} material={flangeMaterial} castShadow receiveShadow>
          <cylinderGeometry args={[0.32, 0.28, 0.05, 32]} />
        </mesh>
        
        {/* Bolts Ring */}
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const radius = 0.22;
          return (
            <mesh 
              key={i}
              position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0.13]} 
              rotation={[Math.PI / 2, 0, 0]} 
              material={flangeMaterial}
            >
              <cylinderGeometry args={[0.015, 0.015, 0.04, 8]} />
            </mesh>
          );
        })}
      </group>

      {/* Part 4: Inner O-Ring */}
      <group position={[0, 0, 0.2 * explosionFactor]}>
        <mesh rotation={[0, 0, 0]} material={rubberMaterial}>
          <torusGeometry args={[0.2, 0.01, 16, 32]} />
        </mesh>
      </group>

      {/* Part 5: Sleeve */}
      <group position={[0, 0, 0.3 * explosionFactor]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={darkMetalMaterial} castShadow receiveShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.3, 32]} />
        </mesh>
      </group>

      {/* Part 6: Front Retaining Ring */}
      <group position={[0, 0, 0.4 * explosionFactor]}>
        <mesh rotation={[0, 0, 0]} material={flangeMaterial}>
          <torusGeometry args={[0.19, 0.008, 16, 32]} />
        </mesh>
      </group>
    </group>
  );
}
