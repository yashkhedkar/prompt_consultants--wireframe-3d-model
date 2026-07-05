import { useRef, useLayoutEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, Mesh } from 'three';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';

interface ImpellerProps {
  onPointerOver?: () => void;
  onPointerOut?: () => void;
  onClick?: () => void;
  wireframe?: boolean;
  sharedRotation?: React.MutableRefObject<number>;
}

export const RealisticImpeller = ({ onPointerOver, onPointerOut, onClick, wireframe = false, sharedRotation }: ImpellerProps) => {
  const impellerRef = useRef<Group>(null);

  // Initial rotation setup
  useLayoutEffect(() => {
    if (impellerRef.current) {
      // Rotate by 180 degrees (Math.PI) on Z-axis to position blades on left side
      impellerRef.current.rotation.set(Math.PI / 2, 0, Math.PI);
    }
  }, []);

  // Rotation animation - use shared rotation if provided, otherwise use local
  useFrame((state, delta) => {
    if (impellerRef.current && sharedRotation) {
      impellerRef.current.rotation.x = Math.PI / 2;
      impellerRef.current.rotation.y = sharedRotation.current;
    }
  });

  const bladeCount = 7;
  const hubRadius = 0.25;
  const shroudRadius = 1.2;
  const bladeHeight = 0.2; 
  const bladeThickness = 0.25; 

  // Unified material matching the main boiler feed pump casing
  const pumpMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc8d0d8,
    metalness: 0.98,
    roughness: 0.12,
    envMapIntensity: 2.5,
    wireframe: wireframe,
    side: THREE.DoubleSide,
  }), [wireframe]);

  // Use the same material for holes to ensure uniform metallic look
  const holeMaterial = pumpMaterial;

  return (
    <group 
      ref={impellerRef} 
      onPointerOver={(e) => { e.stopPropagation(); onPointerOver && onPointerOver(); }}
      onPointerOut={(e) => { e.stopPropagation(); onPointerOut && onPointerOut(); }}
      onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
    >
      {/* Central Hub (Eye of impeller) - Hollow Tapered */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow material={pumpMaterial}>
        <latheGeometry args={[
          [
            new THREE.Vector2(0.075, -0.075), // Inner bottom
            new THREE.Vector2(hubRadius, -0.075), // Outer bottom
            new THREE.Vector2(hubRadius * 0.6, 0.075), // Outer top
            new THREE.Vector2(0.075, 0.075), // Inner top
            new THREE.Vector2(0.075, -0.075) // Close loop
          ],
          12
        ]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Main Hub Disc - Hollow */}
      <mesh position={[0, -0.055, 0]} castShadow receiveShadow material={pumpMaterial} rotation={[Math.PI / 2, 0, 0]}>
        <extrudeGeometry args={[
          (() => {
            const shape = new THREE.Shape();
            shape.absarc(0, 0, hubRadius * 1.2, 0, Math.PI * 2, false);
            const hole = new THREE.Path();
            hole.absarc(0, 0, 0.075, 0, Math.PI * 2, true);
            shape.holes.push(hole);
            return shape;
          })(),
          { depth: 0.05, bevelEnabled: false, curveSegments: 12 }
        ]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Back Shroud (Solid disc) - Hollow */}
      <mesh position={[0, -0.12, 0]} castShadow receiveShadow material={pumpMaterial} rotation={[Math.PI / 2, 0, 0]}>
        <extrudeGeometry args={[
          (() => {
            const shape = new THREE.Shape();
            shape.absarc(0, 0, shroudRadius * 0.88, 0, Math.PI * 2, false);
            const hole = new THREE.Path();
            hole.absarc(0, 0, 0.075, 0, Math.PI * 2, true);
            shape.holes.push(hole);
            return shape;
          })(),
          { depth: 0.04, bevelEnabled: false, curveSegments: 12 }
        ]} />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Impeller Blades - 7 thick curved blades */}
      {Array.from({ length: bladeCount }).map((_, i) => {
        const angle = (i * Math.PI * 2) / bladeCount;
        
        // Create thick, realistic blade geometry
        const segments = 10; // Further optimized segments for performance
        const bladeVertices: number[] = [];
        const bladeIndices: number[] = [];
        
        // Generate thick blade with top and bottom surfaces
        for (let j = 0; j <= segments; j++) {
          const t = j / segments;
          const radius = hubRadius + (shroudRadius - hubRadius) * t;
          
          // Enhanced backward sweep curve for realism
          // Logarithmic spiral-like sweep
          const sweepAngle = t * 1.5; 
          
          // Height profile - taller at hub, tapering down towards shroud
          const heightCurve = bladeHeight * (1 - t * 0.3);
          
          // Blade thickness varies - thicker at root/hub, thinner at tip
          const thickness = bladeThickness * (1.2 - t * 0.8);
          
          // Leading edge (pressure side)
          const x1 = Math.cos(sweepAngle) * radius;
          const z1 = Math.sin(sweepAngle) * radius;
          const y1Top = heightCurve;
          const y1Bottom = -0.14; // Connect to back shroud
          
          // Trailing edge (suction side) - offset for blade width
          // Blade width increases slightly as it goes out
          const bladeWidth = 0.1 + t * 0.15;
          
          // Calculate offset for thickness/width perpendicular to the sweep
          // Simple approximation using angle offset
          const widthAngleOffset = bladeWidth / radius;
          
          const x2 = Math.cos(sweepAngle - widthAngleOffset) * radius;
          const z2 = Math.sin(sweepAngle - widthAngleOffset) * radius;
          const y2Top = heightCurve;
          const y2Bottom = -0.14;
          
          // Add vertices for top and bottom surfaces
          // We create a box-like cross section at each segment
          // 0: Leading Top, 1: Trailing Top, 2: Leading Bottom, 3: Trailing Bottom
          
          // Adjusting for thickness (extruding normal to the mean surface)
          // For simplicity in this procedural generation, we'll just use the y-offset for thickness in the 'height' dimension
          // but real blades have thickness in the normal direction.
          // Let's stick to the previous topology but refine coordinates.
          
          bladeVertices.push(
            x1, y1Top, z1,      // Leading edge top
            x2, y2Top, z2,      // Trailing edge top
            x1, y1Bottom, z1,   // Leading edge bottom
            x2, y2Bottom, z2    // Trailing edge bottom
          );
          
          if (j < segments) {
            const base = j * 4;
            // Top surface
            bladeIndices.push(base, base + 1, base + 4);
            bladeIndices.push(base + 1, base + 5, base + 4);
            
            // Bottom surface (on shroud)
            bladeIndices.push(base + 2, base + 6, base + 3);
            bladeIndices.push(base + 3, base + 6, base + 7);
            
            // Leading edge side
            bladeIndices.push(base, base + 4, base + 2);
            bladeIndices.push(base + 4, base + 6, base + 2);
            
            // Trailing edge side
            bladeIndices.push(base + 1, base + 3, base + 5);
            bladeIndices.push(base + 3, base + 7, base + 5);
            
            // Tip cap (at the end)
            if (j === segments - 1) {
               bladeIndices.push(base + 4, base + 5, base + 6);
               bladeIndices.push(base + 5, base + 7, base + 6);
            }
            // Root cap (at the start)
            if (j === 0) {
               bladeIndices.push(base, base + 2, base + 1);
               bladeIndices.push(base + 1, base + 2, base + 3);
            }
          }
        }
        
        return (
          <group key={`blade-${i}`} rotation={[0, angle, 0]}>
            <mesh castShadow receiveShadow material={pumpMaterial}>
              <bufferGeometry onUpdate={self => self.computeVertexNormals()}>
                <bufferAttribute
                  attach="attributes-position"
                  count={bladeVertices.length / 3}
                  args={[new Float32Array(bladeVertices), 3]}
                />
                <bufferAttribute
                  attach="index"
                  count={bladeIndices.length}
                  args={[new Uint16Array(bladeIndices), 1]}
                />
              </bufferGeometry>
              {wireframe && <Edges threshold={15} color="#FF6600" />}
            </mesh>
          </group>
        );
      })}



      {/* Keyway detail */}
      <mesh position={[0.08, 0.0, 0]} castShadow material={holeMaterial}>
        <boxGeometry args={[0.03, 0.20, 0.04]} />
      </mesh>

      {/* Balance holes */}
      {Array.from({ length: 2 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 2;
        const holeRadius = shroudRadius * 0.7;
        return (
          <mesh
            key={`balance-hole-${i}`}
            position={[
              Math.cos(angle) * holeRadius,
              -0.14,
              Math.sin(angle) * holeRadius
            ]}
            castShadow
            material={holeMaterial}
          >
            <cylinderGeometry args={[0.05, 0.05, 0.05, 6]} />
          </mesh>
        );
      })}

      {/* Surface finish details */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 8;
        const detailRadius = shroudRadius * 0.92;
        return (
          <mesh
            key={`detail-${i}`}
            position={[
              Math.cos(angle) * detailRadius,
              -0.12,
              Math.sin(angle) * detailRadius
            ]}
            rotation={[0, angle, 0]}
            material={pumpMaterial}
          >
            <boxGeometry args={[0.008, 0.008, 0.015]} />
          </mesh>
        );
      })}
    </group>
  );
};
