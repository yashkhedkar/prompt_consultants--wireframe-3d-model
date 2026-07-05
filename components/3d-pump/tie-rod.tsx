import { useMemo } from 'react';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';

interface TieRodProps {
  position: [number, number, number];
  wireframe?: boolean;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
}

export function TieRod({ position, wireframe = false, onPointerOver, onPointerOut }: TieRodProps) {
  // Materials
  const tieRodMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc8d0d8,
    metalness: 0.98,
    roughness: 0.12,
    envMapIntensity: 2.5,
    wireframe: wireframe,
  }), [wireframe]);

  const threadMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x4a5058,
    metalness: 0.93,
    roughness: 0.25,
    envMapIntensity: 1.3,
    wireframe: wireframe,
  }), [wireframe]);

  const nutMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x1a1d20,
    metalness: 0.97,
    roughness: 0.10,
    envMapIntensity: 1.5,
    wireframe: wireframe,
  }), [wireframe]);

  const boltMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0d0d0d,
    metalness: 0.96,
    roughness: 0.08,
    envMapIntensity: 1.4,
    wireframe: wireframe,
  }), [wireframe]);

  return (
    <group
      position={position}
      onPointerOver={(e) => { e.stopPropagation(); onPointerOver && onPointerOver(); }}
      onPointerOut={(e) => { e.stopPropagation(); onPointerOut && onPointerOut(); }}
    >
      {/* Main tie rod shaft */}
      <mesh
        position={[0, 0.15, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        material={tieRodMaterial}
      >
        <cylinderGeometry args={[0.026, 0.026, 5.0, 48]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Surface texture grooves */}
      {Array.from({ length: 18 }).map((_, j) => (
        <mesh
          key={`groove-${j}`}
          position={[-2.2 + (j * 0.24), 0.15, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={new THREE.MeshStandardMaterial({
            color: 0x4a5258,
            metalness: 0.93,
            roughness: 0.28,
            envMapIntensity: 1.4,
            wireframe: wireframe,
          })}
        >
          <cylinderGeometry args={[0.0265, 0.0265, 0.012, 48]} />
          {wireframe && <Edges threshold={15} color="#FF6600" />}
        </mesh>
      ))}

      {/* Threaded ends */}
      <mesh position={[-2.44, 0.15, 0]} rotation={[0, 0, Math.PI / 2]} material={threadMaterial}>
        <cylinderGeometry args={[0.028, 0.028, 0.32, 24]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>
      <mesh position={[2.44, 0.15, 0]} rotation={[0, 0, Math.PI / 2]} material={threadMaterial}>
        <cylinderGeometry args={[0.028, 0.028, 0.32, 24]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Hex nuts */}
      <mesh position={[-2.60, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} material={nutMaterial}>
        <cylinderGeometry args={[0.052, 0.052, 0.065, 6]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>
      <mesh position={[-2.51, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} material={nutMaterial}>
        <cylinderGeometry args={[0.052, 0.052, 0.065, 6]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>
      <mesh position={[2.60, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} material={nutMaterial}>
        <cylinderGeometry args={[0.052, 0.052, 0.065, 6]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>
      <mesh position={[2.51, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} material={nutMaterial}>
        <cylinderGeometry args={[0.052, 0.052, 0.065, 6]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Lock washers */}
      <mesh position={[-2.555, 0.15, 0]} rotation={[0, 0, Math.PI / 2]} material={boltMaterial}>
        <cylinderGeometry args={[0.046, 0.046, 0.018, 32]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>
      <mesh position={[2.555, 0.15, 0]} rotation={[0, 0, Math.PI / 2]} material={boltMaterial}>
        <cylinderGeometry args={[0.046, 0.046, 0.018, 32]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Thread detail rings - left */}
      {Array.from({ length: 10 }).map((_, j) => (
        <mesh
          key={`thread-ring-left-${j}`}
          position={[-2.44 + (j * 0.028), 0.15, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={new THREE.MeshStandardMaterial({
            color: 0x3a4048,
            metalness: 0.9,
            roughness: 0.35,
            wireframe: wireframe,
          })}
        >
          <cylinderGeometry args={[0.029, 0.029, 0.007, 24]} />
          {wireframe && <Edges threshold={15} color="#FF6600" />}
        </mesh>
      ))}

      {/* Thread detail rings - right */}
      {Array.from({ length: 10 }).map((_, j) => (
        <mesh
          key={`thread-ring-right-${j}`}
          position={[2.44 - (j * 0.028), 0.15, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={new THREE.MeshStandardMaterial({
            color: 0x3a4048,
            metalness: 0.9,
            roughness: 0.35,
            wireframe: wireframe,
          })}
        >
          <cylinderGeometry args={[0.029, 0.029, 0.007, 24]} />
          {wireframe && <Edges threshold={15} color="#FF6600" />}
        </mesh>
      ))}
    </group>
  );
}
