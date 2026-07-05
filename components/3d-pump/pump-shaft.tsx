import { useMemo } from 'react';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';

interface PumpShaftProps {
  wireframe?: boolean;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
  onClick?: () => void;
}

export function PumpShaft({ 
  wireframe = false,
  onPointerOver,
  onPointerOut,
  onClick
}: PumpShaftProps) {
  const shaftMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc8d0d8,
    metalness: 0.98,
    roughness: 0.12,
    envMapIntensity: 2.5,
    wireframe: wireframe,
  }), [wireframe]);

  return (
    <group>
      {/* Main shaft running through the entire pump - uniform radius throughout */}
      <mesh 
        position={[-0.5, 0.15, 0]} 
        rotation={[0, 0, Math.PI / 2]} 
        material={shaftMaterial}
        onPointerOver={(e) => { e.stopPropagation(); onPointerOver?.(); }}
        onPointerOut={(e) => { e.stopPropagation(); onPointerOut?.(); }}
        onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
      >
        <cylinderGeometry args={[0.10, 0.10, 6.2, 16]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Shaft extension protruding from bearing housing - same uniform diameter */}
      <mesh 
        position={[-3.9, 0.15, 0]} 
        rotation={[0, 0, Math.PI / 2]}
        material={shaftMaterial}
        onPointerOver={(e) => { e.stopPropagation(); onPointerOver?.(); }}
        onPointerOut={(e) => { e.stopPropagation(); onPointerOut?.(); }}
      >
        <cylinderGeometry args={[0.10, 0.10, 0.6, 16]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Keyway slot on shaft extension for coupling */}
      {/* Shaft end caps - uniform radius */}
      <mesh 
        position={[-4.25, 0.15, 0]} 
        rotation={[0, 0, Math.PI / 2]}
        material={shaftMaterial}
      >
        <cylinderGeometry args={[0.11, 0.10, 0.1, 16]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      <mesh 
        position={[2.6, 0.15, 0]} 
        rotation={[0, 0, Math.PI / 2]}
        material={shaftMaterial}
      >
        <cylinderGeometry args={[0.11, 0.10, 0.1, 16]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

    </group>
  );
}
