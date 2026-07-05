'use client';

import { ThreeElements } from '@react-three/fiber';
import * as THREE from 'three';
import { useMemo } from 'react';

type BearingHousingProps = ThreeElements['group'] & {
  scale?: number | [number, number, number];
  wireframe?: boolean;
  onPointerOver?: (e: any) => void;
  onPointerOut?: (e: any) => void;
};

export function BearingHousing({ scale = 1, wireframe = false, onPointerOver, onPointerOut, ...props }: BearingHousingProps) {
  const blueCasingMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x1e40af, // Industrial blue matching reference
    metalness: 0.75,
    roughness: 0.35,
    envMapIntensity: 1.8,
    wireframe: wireframe
  }), [wireframe]);

  const darkMetalMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x2a2a2a,
    metalness: 0.95,
    roughness: 0.15,
    envMapIntensity: 1.8,
    wireframe: wireframe
  }), [wireframe]);

  const brassAccentMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xb5a642,
    metalness: 0.9,
    roughness: 0.2,
    envMapIntensity: 2.0,
    wireframe: wireframe
  }), [wireframe]);

  const nutMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x4a4a4a,
    metalness: 0.92,
    roughness: 0.18,
    envMapIntensity: 1.6,
    wireframe: wireframe
  }), [wireframe]);

  return (
    <group {...props} onPointerOver={onPointerOver} onPointerOut={onPointerOut} scale={scale}>
      {/* MAIN CIRCULAR BEARING HOUSING BODY */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0, 0]} material={blueCasingMaterial} castShadow receiveShadow>
        <cylinderGeometry args={[0.5, 0.5, 0.8, 16]} />
      </mesh>
      
      {/* HORIZONTAL COOLING FINS - Evenly spaced along the housing */}
      {Array.from({ length: 6 }).map((_, i) => {
        const xPos = -0.35 + (i * 0.14);
        return (
          <mesh 
            key={`cooling-fin-${i}`}
            rotation={[0, 0, Math.PI / 2]}
            position={[xPos, 0, 0]}
            material={blueCasingMaterial}
            castShadow
          >
            <cylinderGeometry args={[0.54, 0.54, 0.025, 16]} />
          </mesh>
        );
      })}
      
      {/* Front mounting flange */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.45, 0, 0]} material={blueCasingMaterial} castShadow receiveShadow>
        <cylinderGeometry args={[0.58, 0.58, 0.08, 16]} />
      </mesh>
      
      {/* Rear mounting flange */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0.45, 0, 0]} material={blueCasingMaterial} castShadow receiveShadow>
        <cylinderGeometry args={[0.56, 0.56, 0.06, 16]} />
      </mesh>
      
      {/* LARGE TAPERED CONE SECTION - After bearing housing (steeper slope >30°) */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0.75, 0, 0]} material={blueCasingMaterial} castShadow receiveShadow>
        <cylinderGeometry args={[0.65, 0.38, 0.6, 16]} />
      </mesh>
      
      {/* MOUNTING FEET - Bottom support */}
      {[[-0.2, -0.58, 0], [0.2, -0.58, 0]].map((pos, i) => (
        <group key={`foot-${i}`} position={pos as [number, number, number]}>
          <mesh material={blueCasingMaterial} castShadow>
            <boxGeometry args={[0.22, 0.12, 0.45]} />
          </mesh>
          <mesh position={[0, -0.08, 0]} material={blueCasingMaterial}>
            <boxGeometry args={[0.26, 0.02, 0.5]} />
          </mesh>
          {/* Mounting holes */}
          {[[-0.1, 0.18], [0.1, 0.18], [-0.1, -0.18], [0.1, -0.18]].map((holePos, j) => (
            <mesh key={`foot-hole-${j}`} position={[holePos[0], -0.09, holePos[1]]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.04, 16]} />
              <meshStandardMaterial color={0x1a1a1a} metalness={0.9} roughness={0.2} wireframe={wireframe} />
            </mesh>
          ))}
        </group>
      ))}
      
      {/* SHAFT COUPLING - Front */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.68, 0, 0]} material={darkMetalMaterial} castShadow>
        <cylinderGeometry args={[0.26, 0.26, 0.1, 16]} />
      </mesh>
      
      {/* Coupling bolts */}
      {Array.from({ length: 3 }).map((_, i) => {
        const angle = (i / 3) * Math.PI * 2;
        const radius = 0.2;
        return (
          <mesh 
            key={`coupling-bolt-${i}`} 
            position={[-0.68, Math.cos(angle) * radius, Math.sin(angle) * radius]} 
            rotation={[0, 0, Math.PI / 2]}
            material={darkMetalMaterial}
          >
            <cylinderGeometry args={[0.018, 0.018, 0.12, 8]} />
          </mesh>
        );
      })}
      
      {/* OIL SIGHT GLASS - Top */}
      <mesh position={[0.1, 0.56, 0]} rotation={[Math.PI / 2, 0, 0]} material={brassAccentMaterial} castShadow>
        <cylinderGeometry args={[0.038, 0.038, 0.06, 16]} />
      </mesh>
      <mesh position={[0.1, 0.59, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.02, 16]} />
        <meshStandardMaterial color={0x88ccff} metalness={0.1} roughness={0.1} transparent opacity={0.7} wireframe={wireframe} />
      </mesh>
      
      {/* OIL DRAIN PLUG - Bottom */}
      <mesh position={[0, -0.52, 0]} rotation={[0, 0, 0]} material={brassAccentMaterial}>
        <cylinderGeometry args={[0.032, 0.025, 0.05, 6]} />
      </mesh>
      
      {/* GREASE NIPPLES */}
      {[
        [0.25, 0.35, 0],
        [-0.25, 0.35, 0],
        [0, 0, 0.52]
      ].map((pos, i) => (
        <group key={`grease-${i}`} position={pos as [number, number, number]}>
          <mesh rotation={i === 2 ? [Math.PI / 2, 0, 0] : [0, 0, Math.PI / 2]} material={brassAccentMaterial}>
            <cylinderGeometry args={[0.018, 0.014, 0.035, 8]} />
          </mesh>
          <mesh 
            position={i === 2 ? [0, 0, 0.022] : [0.022, 0, 0]} 
            rotation={i === 2 ? [Math.PI / 2, 0, 0] : [0, 0, Math.PI / 2]} 
            material={brassAccentMaterial}
          >
            <sphereGeometry args={[0.018, 12, 12]} />
          </mesh>
        </group>
      ))}
      
      {/* CABLE ENTRY BOX - Top side */}
      <mesh position={[0.3, 0.45, 0.25]} rotation={[0, Math.PI / 6, 0]} material={blueCasingMaterial} castShadow>
        <boxGeometry args={[0.12, 0.1, 0.08]} />
      </mesh>
      <mesh position={[0.3, 0.52, 0.25]} material={darkMetalMaterial}>
        <cylinderGeometry args={[0.02, 0.02, 0.04, 16]} />
      </mesh>
      
      {/* NAMEPLATE - Side */}
      <mesh position={[0, -0.35, 0.51]} rotation={[Math.PI / 10, 0, 0]} material={blueCasingMaterial}>
        <boxGeometry args={[0.32, 0.16, 0.01]} />
      </mesh>
      <mesh position={[0, -0.35, 0.516]} rotation={[Math.PI / 10, 0, 0]}>
        <boxGeometry args={[0.3, 0.14, 0.008]} />
        <meshStandardMaterial color={0xf0f0f0} metalness={0.3} roughness={0.6} wireframe={wireframe} />
      </mesh>
      
      {/* LIFTING EYE - Top */}
      <group position={[0, 0.58, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={darkMetalMaterial} castShadow>
          <torusGeometry args={[0.045, 0.014, 8, 16]} />
        </mesh>
        <mesh position={[0, -0.025, 0]} material={darkMetalMaterial}>
          <boxGeometry args={[0.035, 0.05, 0.028]} />
        </mesh>
      </group>
      
      {/* TEMPERATURE SENSOR PORT */}
      <mesh position={[-0.15, 0.42, 0.32]} rotation={[Math.PI / 4, 0, Math.PI / 6]} material={darkMetalMaterial}>
        <cylinderGeometry args={[0.014, 0.014, 0.07, 12]} />
      </mesh>
      
      {/* BEARING ACCESS COVER - Rear */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0.52, 0, 0]} material={blueCasingMaterial} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.05, 16]} />
      </mesh>
      
      {/* Access cover bolts */}
      {Array.from({ length: 4 }).map((_, i) => {
        const angle = (i / 4) * Math.PI * 2;
        const radius = 0.28;
        return (
          <group key={`access-bolt-${i}`}>
            <mesh 
              position={[0.52, Math.cos(angle) * radius, Math.sin(angle) * radius]} 
              rotation={[0, 0, Math.PI / 2]}
              material={darkMetalMaterial}
            >
              <cylinderGeometry args={[0.016, 0.016, 0.06, 8]} />
            </mesh>
            <mesh 
              position={[0.55, Math.cos(angle) * radius, Math.sin(angle) * radius]} 
              rotation={[0, 0, Math.PI / 2]}
              material={nutMaterial}
            >
              <cylinderGeometry args={[0.025, 0.025, 0.02, 6]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
