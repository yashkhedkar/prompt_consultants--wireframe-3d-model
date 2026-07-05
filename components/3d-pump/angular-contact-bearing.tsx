import { useMemo } from 'react';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';

interface AngularContactBearingProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  wireframe?: boolean;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
  onClick?: () => void;
}

export function AngularContactBearing({ 
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  wireframe = false,
  onPointerOver,
  onPointerOut,
  onClick
}: AngularContactBearingProps) {
  // Materials
  const outerRingMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc8d0d8,
    metalness: 0.98,
    roughness: 0.12,
    wireframe: wireframe,
  }), [wireframe]);

  const innerRingMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc8d0d8,
    metalness: 0.98,
    roughness: 0.12,
    wireframe: wireframe,
  }), [wireframe]);

  const ballMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x808890,
    metalness: 0.98,
    roughness: 0.08,
    wireframe: wireframe,
  }), [wireframe]);

  const cageMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xd4a574,
    metalness: 0.6,
    roughness: 0.4,
    wireframe: wireframe,
  }), [wireframe]);

  return (
    <group 
      position={position} 
      rotation={rotation}
      scale={scale}
      onPointerOver={(e) => { e.stopPropagation(); onPointerOver?.(); }}
      onPointerOut={(e) => { e.stopPropagation(); onPointerOut?.(); }}
      onClick={(e) => { e.stopPropagation(); onClick?.(); }}
    >
      {/* Outer ring - Rotated to align with YZ plane (perpendicular to X-axis shaft) */}
      <mesh rotation={[0, Math.PI / 2, 0]} material={outerRingMaterial}>
        <torusGeometry args={[6, 0.9, 16, 48]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Inner ring - Rotated to align with YZ plane */}
      <mesh rotation={[0, Math.PI / 2, 0]} material={innerRingMaterial}>
        <torusGeometry args={[4, 0.7, 16, 48]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Bearing balls */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 5;
        return (
          <mesh 
            key={`ball-${i}`}
            position={[0, Math.cos(angle) * radius, Math.sin(angle) * radius]}
            material={ballMaterial}
          >
            <sphereGeometry args={[0.6, 16, 16]} />
            {wireframe && <Edges threshold={15} color="#FF6600" />}
          </mesh>
        );
      })}

      {/* Cage segments */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 5;
        return (
          <mesh 
            key={`cage-${i}`}
            position={[0, Math.cos(angle) * radius, Math.sin(angle) * radius]}
            rotation={[0, angle, 0]}
            material={cageMaterial}
          >
            <boxGeometry args={[0.2, 1.3, 0.2]} />
            {wireframe && <Edges threshold={15} color="#FF6600" />}
          </mesh>
        );
      })}
    </group>
  );
}
