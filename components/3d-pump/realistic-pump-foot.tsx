import { useState, useMemo } from 'react';
import * as THREE from 'three';
import { Html, Edges } from '@react-three/drei';

interface RealisticPumpFootProps {
  position?: [number, number, number];
  wireframe?: boolean;
}

export function RealisticPumpFoot({ 
  position = [0, 0, 0],
  wireframe: _ignored = false 
}: RealisticPumpFootProps) {
  const wireframe = false;
  const [hoveredInfo, setHoveredInfo] = useState<{ name: string, position: [number, number, number] } | null>(null);

  // Materials
  // Materials matching the main pump
  const baseMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc8d0d8, // Flange material color
    metalness: 0.98,
    roughness: 0.12,
    envMapIntensity: 2.5,
    wireframe: wireframe,
  }), [wireframe]);

  const topPlateMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc8d0d8, // Chrome casing material color
    metalness: 0.98,
    roughness: 0.12,
    envMapIntensity: 2.5,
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
    <group position={position}>
      {/* Main base platform */}
      <mesh 
        position={[0.15, 0, 0]} 
        material={baseMaterial}
        onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'Pump Foot Base', position: [0, 0.3, 0] }); }}
        onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
      >
        <boxGeometry args={[5.6, 0.25, 1.8]} />
      </mesh>

      {/* Top mounting plate */}
      <mesh 
        position={[0.15, 0.2, 0]} 
        material={topPlateMaterial}
        onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'Mounting Plate', position: [0, 0.5, 0] }); }}
        onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
      >
        <boxGeometry args={[5.3, 0.15, 1.6]} />
      </mesh>

      {/* Mounting pedestals for pump feet (3 positions) */}
      {[-1.8, 0.15, 2.1].map((x, i) => (
        <group key={`pedestal-${i}`} position={[x, 0.35, 0]}>
          <mesh material={topPlateMaterial}>
            <boxGeometry args={[0.5, 0.2, 0.7]} />
          </mesh>
          
          {/* Bolt holes for connecting to pump feet */}
          {[[-0.18, 0.25], [0.18, 0.25], [-0.18, -0.25], [0.18, -0.25]].map((pos, j) => (
            <mesh 
              key={`pedestal-bolt-${j}`} 
              position={[pos[0], 0.12, pos[1]]} 
              material={boltMaterial}
            >
              <cylinderGeometry args={[0.022, 0.022, 0.08, 16]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Anchor bolt holes at corners */}
      {[
        [-2.35, -0.8], [2.65, -0.8], 
        [-2.35, 0.8], [2.65, 0.8]
      ].map((pos, i) => (
        <mesh 
          key={`anchor-${i}`} 
          position={[pos[0], -0.08, pos[1]]} 
          material={boltMaterial}
        >
          <cylinderGeometry args={[0.035, 0.035, 0.12, 16]} />
        </mesh>
      ))}

      {/* Reinforcement ribs */}
      {[-1.35, -0.35, 0.65, 1.65].map((x, i) => (
        <mesh 
          key={`rib-${i}`} 
          position={[x, 0.08, 0]} 
          rotation={[0, 0, 0]}
          material={baseMaterial}
        >
          <boxGeometry args={[0.15, 0.15, 1.6]} />
        </mesh>
      ))}

      {/* Hover Tooltip */}
      {hoveredInfo && (
        <Html position={hoveredInfo.position}>
          <div style={{ 
            background: 'rgba(0, 0, 0, 0.8)', 
            color: 'white', 
            padding: '4px 8px', 
            borderRadius: '4px',
            fontSize: '12px',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            fontFamily: 'Inter, sans-serif',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(4px)'
          }}>
            {hoveredInfo.name}
          </div>
        </Html>
      )}
    </group>
  );
}
