import { useState, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html, Edges } from '@react-three/drei';
import { RealisticImpeller } from './realistic-impeller';
import { RealisticDiffuser } from './realistic-diffuser';
import { PumpShaft } from './pump-shaft';
import { AngularContactBearing } from './angular-contact-bearing';
import { MechanicalSeal } from './mechanical-seal';
import { BearingHousing } from './bearing-housing';
import { SelectableGroup } from './selectable-group';

interface ReturnChannelCasingProps {
  exploded?: boolean;
  wireframe?: boolean;
  selectedComponent?: string | null;
  onComponentClick?: (componentName: string | null, position?: [number, number, number]) => void;
}

// Material Props Constants
const CHROME_PROPS = { color: 0xc8d0d8, metalness: 0.98, roughness: 0.12, envMapIntensity: 2.5, transparent: true };
const GRAY_METAL_PROPS = { color: 0xc8d0d8, metalness: 0.98, roughness: 0.12, envMapIntensity: 2.5, transparent: true };
const BOLT_PROPS = { color: 0x0d0d0d, metalness: 0.96, roughness: 0.08, envMapIntensity: 1.4 };
const FLANGE_PROPS = { color: 0x1e40af, metalness: 0.75, roughness: 0.35, envMapIntensity: 1.8 };
const TIE_ROD_PROPS = { color: 0xc8d0d8, metalness: 0.98, roughness: 0.12, envMapIntensity: 2.5 };
const THREAD_PROPS = { color: 0x4a5058, metalness: 0.93, roughness: 0.25, envMapIntensity: 1.3 };
const NUT_PROPS = { color: 0x1a1d20, metalness: 0.97, roughness: 0.10, envMapIntensity: 1.5 };

export function ReturnChannelCasing({ 
  exploded = false, 
  wireframe = false,
  selectedComponent = null,
  onComponentClick
}: ReturnChannelCasingProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredInfo, setHoveredInfo] = useState<{ name: string, position: [number, number, number] } | null>(null);
  
  // Shared rotation for all impellers
  const sharedImpellerRotation = useRef<number>(0);

  // Animation loop for rotation only
  useFrame((state, delta) => {
    sharedImpellerRotation.current -= 3.0 * delta; // Clockwise rotation
  });

  // Flange Shape with Hole for Bearings
  const flangeShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 0.72, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, 0.35, 0, Math.PI * 2, true); // 0.35 radius hole for bearing
    shape.holes.push(hole);
    return shape;
  }, []);

  // Blind Flange Shape (No Hole) for Discharge End
  const blindFlangeShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 0.72, 0, Math.PI * 2, false);
    return shape;
  }, []);

  const flangeExtrudeSettings = useMemo(() => ({
    depth: 0.14,
    bevelEnabled: false,
    curveSegments: 12,
    steps: 1,
  }), []);

  // Port Flange Shape
  const portFlangeShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 0.42, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, 0.25, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return shape;
  }, []);

  const portFlangeExtrudeSettings = useMemo(() => ({
    depth: 0.05,
    bevelEnabled: false,
    curveSegments: 8,
    steps: 1,
  }), []);

  // Helper to determine wireframe state
  const getWireframe = (name: string) => {
    if (selectedComponent) {
      return selectedComponent !== name;
    }
    return wireframe;
  };

  const handleComponentClick = (name: string, position?: [number, number, number]) => {
    if (onComponentClick) {
      onComponentClick(selectedComponent === name ? null : name, position);
    }
  };

  return (
    <group ref={groupRef} rotation={[0, 0, 0]}>
      {/* Main Casing Body Group */}
      <SelectableGroup
        name="ReturnChannelCasing"
        selectedName={selectedComponent}
        basePosition={[0.15, 0.15, 0]}
        isExploded={exploded}
        onClick={(e) => { e.stopPropagation(); handleComponentClick('ReturnChannelCasing', [0, 0.15, 0]); }}
      >
        {/* Main chrome outer casing - cylindrical body */}
        <mesh 
          rotation={[0, 0, Math.PI / 2]} 
          onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'Return Channel Casing', position: [0, 0.8, 0] }); }}
          onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
        >
          <cylinderGeometry args={[0.52, 0.52, 5.1, 16]} />
          <meshStandardMaterial {...CHROME_PROPS} opacity={exploded ? 0.3 : 1} wireframe={getWireframe('ReturnChannelCasing')} />
          {getWireframe('ReturnChannelCasing') && <Edges threshold={15} color="#FF6600" />}
        </mesh>

        {/* Inner gray metallic core */}
        <mesh 
          rotation={[0, 0, Math.PI / 2]} 
        >
          <cylinderGeometry args={[0.42, 0.42, 5.15, 16]} />
          <meshStandardMaterial {...GRAY_METAL_PROPS} opacity={exploded ? 0.3 : 1} wireframe={getWireframe('ReturnChannelCasing')} />
          {getWireframe('ReturnChannelCasing') && <Edges threshold={15} color="#FF6600" />}
        </mesh>

        {/* Segmented casing sections */}
        {[-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4].map((x, i) => (
          <mesh key={`seam-${i}`} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.525, 0.525, 0.035, 12]} />
            <meshBasicMaterial color={0x1a3a50} transparent opacity={exploded ? 0.2 : 1} wireframe={getWireframe('ReturnChannelCasing')} />
            {getWireframe('ReturnChannelCasing') && <Edges threshold={15} color="#FF6600" />}
          </mesh>
        ))}
      </SelectableGroup>

      {/* Inlet port (Suction Casing) */}
      <SelectableGroup
        name="InletPort"
        selectedName={selectedComponent}
        basePosition={[-1.9, 0.72, 0]}
        isExploded={exploded}
        onClick={(e) => { e.stopPropagation(); handleComponentClick('InletPort', [-1.9, 0.72, 0]); }}
      >
        <group 
          onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'Discharge Suction', position: [-1.9, 1.2, 0] }); }}
          onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
        >
          {/* Neck connecting to body - Open ended tube */}
          <mesh rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.25, 0.28, 0.42, 12, 1, true]} />
            <meshStandardMaterial {...CHROME_PROPS} opacity={1} side={THREE.DoubleSide} wireframe={getWireframe('InletPort')} />
            {getWireframe('InletPort') && <Edges threshold={15} color="#FF6600" />}
          </mesh>

          {/* Simulated Hole into casing */}
          <mesh position={[0, -0.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.27, 12]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          
          {/* Realistic Flange */}
          <group position={[0, 0.20, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <extrudeGeometry args={[portFlangeShape, portFlangeExtrudeSettings]} />
              <meshStandardMaterial {...CHROME_PROPS} opacity={1} wireframe={getWireframe('InletPort')} />
              {getWireframe('InletPort') && <Edges threshold={15} color="#FF6600" />}
            </mesh>
            
            {/* Bolts */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const radius = 0.36;
              return (
                <mesh key={`inlet-hole-${i}`} position={[Math.cos(angle) * radius, 0.05, Math.sin(angle) * radius]}>
                  <cylinderGeometry args={[0.02, 0.02, 0.09, 8]} />
                  <meshStandardMaterial color="#1a1a1a" wireframe={getWireframe('InletPort')} />
                </mesh>
              );
            })}
          </group>
        </group>
      </SelectableGroup>

      {/* Outlet port (Discharge Casing) */}
      <SelectableGroup
        name="OutletPort"
        selectedName={selectedComponent}
        basePosition={[1.9, 0.72, 0]}
        isExploded={exploded}
        onClick={(e) => { e.stopPropagation(); handleComponentClick('OutletPort', [1.9, 0.72, 0]); }}
      >
        <group 
          onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'Suction Casing', position: [1.9, 1.2, 0] }); }}
          onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
        >
          {/* Neck connecting to body - Open ended tube */}
          <mesh rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.25, 0.28, 0.42, 12, 1, true]} />
            <meshStandardMaterial {...CHROME_PROPS} opacity={1} side={THREE.DoubleSide} wireframe={getWireframe('OutletPort')} />
            {getWireframe('OutletPort') && <Edges threshold={15} color="#FF6600" />}
          </mesh>

          {/* Simulated Hole into casing */}
          <mesh position={[0, -0.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.27, 12]} />
            <meshBasicMaterial color="#000000" />
          </mesh>

          {/* Realistic Flange */}
          <group position={[0, 0.20, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <extrudeGeometry args={[portFlangeShape, portFlangeExtrudeSettings]} />
              <meshStandardMaterial {...CHROME_PROPS} opacity={1} wireframe={getWireframe('OutletPort')} />
              {getWireframe('OutletPort') && <Edges threshold={15} color="#FF6600" />}
            </mesh>
            
            {/* Bolts */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const radius = 0.36;
              return (
                <mesh key={`outlet-hole-${i}`} position={[Math.cos(angle) * radius, 0.05, Math.sin(angle) * radius]}>
                  <cylinderGeometry args={[0.02, 0.02, 0.09, 8]} />
                  <meshStandardMaterial color="#1a1a1a" wireframe={getWireframe('OutletPort')} />
                </mesh>
              );
            })}
          </group>
        </group>
      </SelectableGroup>

      {/* 13 Stages: Impeller -> O-ring -> Diffuser */}
      {Array.from({ length: 13 }).map((_, i) => {
        const baseX = -2.2 + (i * 0.365);
        const explodedX = (i - 6) * 0.8;
        
        return (
          <group key={`stage-${i}`}>
            {/* Impeller */}
            <SelectableGroup
              name={`Impeller-${i}`}
              selectedName={selectedComponent}
              basePosition={[baseX, 0.15, 0]}
              explodedPosition={[explodedX, 0.15, 0]}
              isExploded={exploded}
              explosionDelay={500 + (i * 50)}
              onClick={(e) => { 
                e.stopPropagation(); 
                const targetPos = exploded ? [explodedX, 0.15, 0] : [baseX, 0.15, 0];
                handleComponentClick(`Impeller-${i}`, targetPos as [number, number, number]); 
              }}
            >
              <group rotation={[0, Math.PI / 2, 0]} scale={[0.34, 0.34, 0.34]}>
                <RealisticImpeller 
                  onPointerOver={() => setHoveredInfo({ name: 'Impeller', position: [0, 0.5, 0] })}
                  onPointerOut={() => setHoveredInfo(null)}
                  wireframe={getWireframe(`Impeller-${i}`)}
                  sharedRotation={sharedImpellerRotation}
                />
              </group>
            </SelectableGroup>

            {/* O-ring */}
            <SelectableGroup
              name={`O-ring-${i}`}
              selectedName={selectedComponent}
              basePosition={[baseX + 0.15, 0.15, 0]}
              explodedPosition={[explodedX + 0.15, 0.15, 0]}
              isExploded={exploded}
              explosionDelay={500 + (i * 50)}
              onClick={(e) => { 
                e.stopPropagation(); 
                const targetPos = exploded ? [explodedX + 0.15, 0.15, 0] : [baseX + 0.15, 0.15, 0];
                handleComponentClick(`O-ring-${i}`, targetPos as [number, number, number]); 
              }}
            >
              <mesh 
                rotation={[0, Math.PI / 2, 0]}
                onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'O-ring', position: [0, 0.5, 0] }); }}
                onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
              >
                <torusGeometry args={[0.48, 0.015, 4, 12]} />
                <meshStandardMaterial color="#1a1a1a" roughness={0.9} wireframe={getWireframe(`O-ring-${i}`)} />
                {getWireframe(`O-ring-${i}`) && <Edges threshold={15} color="#FF6600" />}
              </mesh>
            </SelectableGroup>

            {/* Diffuser - Now included for all stages */}
            <SelectableGroup
              name={`Diffuser-${i}`}
              selectedName={selectedComponent}
              basePosition={[baseX + 0.25, 0.15, 0]}
              explodedPosition={[explodedX + 0.25, 0.15, 0]}
              isExploded={exploded}
              explosionDelay={500 + (i * 50)}
              onClick={(e) => { 
                e.stopPropagation(); 
                const targetPos = exploded ? [explodedX + 0.25, 0.15, 0] : [baseX + 0.25, 0.15, 0];
                handleComponentClick(`Diffuser-${i}`, targetPos as [number, number, number]); 
              }}
            >
              <group rotation={[0, Math.PI / 2, 0]} scale={[0.68, 0.68, 0.68]}>
                <RealisticDiffuser 
                   rotation={[Math.PI / 2, 0, 0]}
                   onPointerOver={() => setHoveredInfo({ name: 'Diffuser', position: [0, 0.5, 0] })}
                   onPointerOut={() => setHoveredInfo(null)}
                   wireframe={getWireframe(`Diffuser-${i}`)}
                />
              </group>
            </SelectableGroup>
          </group>
        );
      })}

      {/* Pump Shaft */}
      <SelectableGroup
        name="PumpShaft"
        selectedName={selectedComponent}
        basePosition={[0, 0, 0]}
        isExploded={exploded}
        onClick={(e) => { e.stopPropagation(); handleComponentClick('PumpShaft', [0, 0, 0]); }}
      >
        <PumpShaft 
          wireframe={getWireframe('PumpShaft')} 
          onPointerOver={() => setHoveredInfo({ name: 'Pump Shaft', position: [0, 0.5, 0] })}
          onPointerOut={() => setHoveredInfo(null)}
        />
      </SelectableGroup>

      {/* Angular Contact Bearings */}
      <SelectableGroup
        name="AngularContactBearing-Left"
        selectedName={selectedComponent}
        basePosition={[-2.42, 0.15, 0]}
        explodedPosition={[-5.0, 0.15, 0]}
        isExploded={exploded}
        explosionDelay={0}
        onClick={(e) => { 
          e.stopPropagation(); 
          const targetPos = exploded ? [-5.0, 0.15, 0] : [-2.42, 0.15, 0];
          handleComponentClick('AngularContactBearing-Left', targetPos as [number, number, number]); 
        }}
      >
        <AngularContactBearing 
          scale={0.05}
          onPointerOver={() => setHoveredInfo({ name: 'Angular Contact Bearing', position: [0, 0.5, 0] })}
          onPointerOut={() => setHoveredInfo(null)}
          wireframe={getWireframe('AngularContactBearing-Left')}
        />
      </SelectableGroup>

      <SelectableGroup
        name="AngularContactBearing-Right"
        selectedName={selectedComponent}
        basePosition={[2.72, 0.15, 0]}
        explodedPosition={[5.3, 0.15, 0]}
        isExploded={exploded}
        explosionDelay={0}
        onClick={(e) => { 
          e.stopPropagation(); 
          const targetPos = exploded ? [5.3, 0.15, 0] : [2.72, 0.15, 0];
          handleComponentClick('AngularContactBearing-Right', targetPos as [number, number, number]); 
        }}
      >
        <AngularContactBearing 
          scale={0.05}
          onPointerOver={() => setHoveredInfo({ name: 'Angular Contact Bearing', position: [0, 0.5, 0] })}
          onPointerOut={() => setHoveredInfo(null)}
          wireframe={getWireframe('AngularContactBearing-Right')}
        />
      </SelectableGroup>

      {/* Bearing Housing - Suction Side (Before Mechanical Seal) */}
      <SelectableGroup
        name="BearingHousing-Suction"
        selectedName={selectedComponent}
        basePosition={[-2.62, 0.15, 0]}
        explodedPosition={[-7.1, 0.15, 0]}
        isExploded={exploded}
        explosionDelay={0}
        onClick={(e) => { 
          e.stopPropagation(); 
          const targetPos = exploded ? [-7.1, 0.15, 0] : [-2.62, 0.15, 0];
          handleComponentClick('BearingHousing-Suction', targetPos as [number, number, number]); 
        }}
      >
        <BearingHousing 
          scale={0.8}
          wireframe={getWireframe('BearingHousing-Suction')}
          onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'Bearing Housing', position: [0, 0.5, 0] }); }}
          onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
        />
      </SelectableGroup>

      {/* Connection Disc - Connects Bearing Housing to Return Channel Casing */}
      <SelectableGroup
        name="ConnectionDisc"
        selectedName={selectedComponent}
        basePosition={[-2.47, 0.15, 0]}
        explodedPosition={[-6.95, 0.15, 0]}
        isExploded={exploded}
        explosionDelay={0}
        onClick={(e) => { 
          e.stopPropagation(); 
          const targetPos = exploded ? [-6.95, 0.15, 0] : [-2.47, 0.15, 0];
          handleComponentClick('ConnectionDisc', targetPos as [number, number, number]); 
        }}
      >
        <group
          onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'Connection Disc', position: [0, 0.8, 0] }); }}
          onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
        >
          {/* Main blue circular disc */}
          <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.58, 0.58, 0.14, 16]} />
            <meshStandardMaterial 
              color={0x1e40af} 
              metalness={0.75} 
              roughness={0.35} 
              envMapIntensity={1.8}
              wireframe={getWireframe('ConnectionDisc')} 
            />
            {getWireframe('ConnectionDisc') && <Edges threshold={15} color="#FF6600" />}
          </mesh>
          
          {/* Inner disc ring for structural support */}
          <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0, 0]}>
            <cylinderGeometry args={[0.30, 0.30, 0.15, 16]} />
            <meshStandardMaterial 
              color={0x2a2a2a} 
              metalness={0.95} 
              roughness={0.15} 
              envMapIntensity={1.8}
              wireframe={getWireframe('ConnectionDisc')} 
            />
            {getWireframe('ConnectionDisc') && <Edges threshold={15} color="#FF6600" />}
          </mesh>
          
          {/* CONNECTION BOLTS - Connecting disc to bearing housing (back side) */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const radius = 0.51;
            return (
              <group key={`disc-back-bolt-${i}`}>
                {/* Bolt shaft extending from bearing housing to disc */}
                <mesh 
                  position={[-0.08, Math.cos(angle) * radius, Math.sin(angle) * radius]} 
                  rotation={[0, 0, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.018, 0.018, 0.10, 8]} />
                  <meshStandardMaterial {...BOLT_PROPS} wireframe={getWireframe('ConnectionDisc')} />
                  {getWireframe('ConnectionDisc') && <Edges threshold={15} color="#FF6600" />}
                </mesh>
                
                {/* Hex nut on disc back side (towards bearing housing) */}
                <mesh 
                  position={[-0.07, Math.cos(angle) * radius, Math.sin(angle) * radius]} 
                  rotation={[0, 0, Math.PI / 2]}
                  castShadow
                >
                  <cylinderGeometry args={[0.030, 0.030, 0.022, 6]} />
                  <meshStandardMaterial {...NUT_PROPS} wireframe={getWireframe('ConnectionDisc')} />
                  {getWireframe('ConnectionDisc') && <Edges threshold={15} color="#FF6600" />}
                </mesh>
                
                {/* Washer under nut */}
                <mesh 
                  position={[-0.05, Math.cos(angle) * radius, Math.sin(angle) * radius]} 
                  rotation={[0, 0, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.025, 0.025, 0.008, 12]} />
                  <meshStandardMaterial {...BOLT_PROPS} wireframe={getWireframe('ConnectionDisc')} />
                  {getWireframe('ConnectionDisc') && <Edges threshold={15} color="#FF6600" />}
                </mesh>
              </group>
            );
          })}
          
          {/* CONNECTION BOLTS - Connecting disc to return channel casing (front side) */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const radius = 0.51;
            return (
              <group key={`disc-front-bolt-${i}`}>
                {/* Bolt shaft extending from disc to casing */}
                <mesh 
                  position={[0.08, Math.cos(angle) * radius, Math.sin(angle) * radius]} 
                  rotation={[0, 0, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.018, 0.018, 0.10, 8]} />
                  <meshStandardMaterial {...BOLT_PROPS} wireframe={getWireframe('ConnectionDisc')} />
                  {getWireframe('ConnectionDisc') && <Edges threshold={15} color="#FF6600" />}
                </mesh>
                
                {/* Hex nut on disc front side (towards casing) */}
                <mesh 
                  position={[0.07, Math.cos(angle) * radius, Math.sin(angle) * radius]} 
                  rotation={[0, 0, Math.PI / 2]}
                  castShadow
                >
                  <cylinderGeometry args={[0.030, 0.030, 0.022, 6]} />
                  <meshStandardMaterial {...NUT_PROPS} wireframe={getWireframe('ConnectionDisc')} />
                  {getWireframe('ConnectionDisc') && <Edges threshold={15} color="#FF6600" />}
                </mesh>
                
                {/* Washer under nut */}
                <mesh 
                  position={[0.05, Math.cos(angle) * radius, Math.sin(angle) * radius]} 
                  rotation={[0, 0, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.025, 0.025, 0.008, 12]} />
                  <meshStandardMaterial {...BOLT_PROPS} wireframe={getWireframe('ConnectionDisc')} />
                  {getWireframe('ConnectionDisc') && <Edges threshold={15} color="#FF6600" />}
                </mesh>
              </group>
            );
          })}
          
          {/* Disc reinforcement ribs */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <mesh 
                key={`disc-rib-${i}`}
                position={[0, Math.cos(angle) * 0.42, Math.sin(angle) * 0.42]}
                rotation={[0, angle, Math.PI / 2]}
                castShadow
              >
                <boxGeometry args={[0.28, 0.05, 0.020]} />
                <meshStandardMaterial 
                  color={0x1e40af} 
                  metalness={0.75} 
                  roughness={0.35} 
                  envMapIntensity={1.8}
                  wireframe={getWireframe('ConnectionDisc')} 
                />
                {getWireframe('ConnectionDisc') && <Edges threshold={15} color="#FF6600" />}
              </mesh>
            );
          })}
        </group>
      </SelectableGroup>

      {/* Mechanical Seal - Suction Side */}
      <SelectableGroup
        name="MechanicalSeal-Suction"
        selectedName={selectedComponent}
        basePosition={[-2.65, 0.15, 0]}
        explodedPosition={[-6.15, 0.15, 0]} // Between Bearing Housing (-7.3) and Angular Contact Bearing (-5.0)
        isExploded={exploded}
        explosionDelay={0}
        onClick={(e) => { 
          e.stopPropagation(); 
          const targetPos = exploded ? [-6.15, 0.15, 0] : [-2.65, 0.15, 0];
          handleComponentClick('MechanicalSeal-Suction', targetPos as [number, number, number]); 
        }}
      >
        <MechanicalSeal 
          rotation={[0, Math.PI / 2, 0]}
          scale={[1, 1, 1]}
          exploded={exploded}
          wireframe={getWireframe('MechanicalSeal-Suction')}
          onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'Mechanical Seal (Suction)', position: [0, 0.8, 0] }); }}
          onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
        />
      </SelectableGroup>

      {/* Left Flange */}
      <SelectableGroup
        name="LeftFlange"
        selectedName={selectedComponent}
        basePosition={[-2.42, 0.15, 0]}
        explodedPosition={[-6.42, 0.15, 0]} // -2.42 + (-4.0)
        isExploded={exploded}
        explosionDelay={0}
        onClick={(e) => { 
          e.stopPropagation(); 
          const targetPos = exploded ? [-6.42, 0.15, 0] : [-2.42, 0.15, 0];
          handleComponentClick('LeftFlange', targetPos as [number, number, number]); 
        }}
      >
        <group>
          {/* Main Flange Disk with Hole */}
          <mesh 
            rotation={[0, Math.PI / 2, 0]} 
            position={[-0.07, 0, 0]}
          >
            <extrudeGeometry args={[flangeShape, flangeExtrudeSettings]} />
            <meshStandardMaterial {...FLANGE_PROPS} wireframe={getWireframe('LeftFlange')} />
            {getWireframe('LeftFlange') && <Edges threshold={15} color="#FF6600" />}
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.13, 0.13, 0.16, 12]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.7} roughness={0.4} wireframe={getWireframe('LeftFlange')} />
            {getWireframe('LeftFlange') && <Edges threshold={15} color="#FF6600" />}
          </mesh>
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const radius = 0.62;
            return (
              <group key={`left-bolt-${i}`} position={[0, Math.cos(angle) * radius, Math.sin(angle) * radius]}>
                <mesh position={[-0.09, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.028, 0.028, 0.18, 12]} />
                  <meshStandardMaterial {...BOLT_PROPS} wireframe={getWireframe('LeftFlange')} />
                  {getWireframe('LeftFlange') && <Edges threshold={15} color="#FF6600" />}
                </mesh>
                <mesh position={[-0.045, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.045, 0.028, 0.045, 6]} />
                  <meshStandardMaterial {...BOLT_PROPS} wireframe={getWireframe('LeftFlange')} />
                  {getWireframe('LeftFlange') && <Edges threshold={15} color="#FF6600" />}
                </mesh>
              </group>
            );
          })}
        </group>
      </SelectableGroup>

      {/* Right Flange */}
      <SelectableGroup
        name="RightFlange"
        selectedName={selectedComponent}
        basePosition={[2.72, 0.15, 0]}
        explodedPosition={[6.72, 0.15, 0]} // 2.72 + 4.0
        isExploded={exploded}
        explosionDelay={0}
        onClick={(e) => { 
          e.stopPropagation(); 
          const targetPos = exploded ? [6.72, 0.15, 0] : [2.72, 0.15, 0];
          handleComponentClick('RightFlange', targetPos as [number, number, number]); 
        }}
      >
        <group>
          {/* Main Flange Disk - Solid Blind Flange */}
          <mesh 
            rotation={[0, Math.PI / 2, 0]} 
            position={[-0.07, 0, 0]}
          >
            <extrudeGeometry args={[blindFlangeShape, flangeExtrudeSettings]} />
            <meshStandardMaterial {...FLANGE_PROPS} wireframe={getWireframe('RightFlange')} />
            {getWireframe('RightFlange') && <Edges threshold={15} color="#FF6600" />}
          </mesh>
          
          {/* Center Cap Detail */}
          <mesh rotation={[0, 0, Math.PI / 2]} position={[0.08, 0, 0]}>
            <cylinderGeometry args={[0.30, 0.30, 0.05, 12]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.7} roughness={0.4} wireframe={getWireframe('RightFlange')} />
            {getWireframe('RightFlange') && <Edges threshold={15} color="#FF6600" />}
          </mesh>

          {/* Reinforcement Ribs */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <mesh 
                key={`right-rib-${i}`}
                position={[0.02, Math.cos(angle) * 0.45, Math.sin(angle) * 0.45]}
                rotation={[0, angle, Math.PI / 2]}
              >
                <boxGeometry args={[0.28, 0.05, 0.020]} />
                <meshStandardMaterial {...FLANGE_PROPS} wireframe={getWireframe('RightFlange')} />
                {getWireframe('RightFlange') && <Edges threshold={15} color="#FF6600" />}
              </mesh>
            );
          })}

          {/* Bolts */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const radius = 0.62;
            return (
              <group key={`right-bolt-${i}`} position={[0, Math.cos(angle) * radius, Math.sin(angle) * radius]}>
                <mesh position={[0.09, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.028, 0.028, 0.18, 12]} />
                  <meshStandardMaterial {...BOLT_PROPS} wireframe={getWireframe('RightFlange')} />
                  {getWireframe('RightFlange') && <Edges threshold={15} color="#FF6600" />}
                </mesh>
                <mesh position={[0.045, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.045, 0.028, 0.045, 6]} />
                  <meshStandardMaterial {...BOLT_PROPS} wireframe={getWireframe('RightFlange')} />
                  {getWireframe('RightFlange') && <Edges threshold={15} color="#FF6600" />}
                </mesh>
              </group>
            );
          })}
        </group>
      </SelectableGroup>

      {/* Mounting feet */}
      {[-1.8, 0.15, 2.1].map((x, i) => (
        <SelectableGroup
          key={`foot-${i}`}
          name={`MountingFoot-${i}`}
          selectedName={selectedComponent}
          basePosition={[x, -0.42, 0]}
          isExploded={exploded}
          onClick={(e) => { e.stopPropagation(); handleComponentClick(`MountingFoot-${i}`, [x, -0.42, 0]); }}
        >
          <group 
            onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'Pump Foot', position: [0, -0.2, 0] }); }}
            onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
          >
            <mesh>
              <boxGeometry args={[0.4, 0.1, 0.6]} />
              <meshStandardMaterial {...CHROME_PROPS} wireframe={getWireframe(`MountingFoot-${i}`)} />
              {getWireframe(`MountingFoot-${i}`) && <Edges threshold={15} color="#FF6600" />}
            </mesh>
            <mesh position={[0, -0.07, 0]}>
              <boxGeometry args={[0.45, 0.05, 0.65]} />
              <meshStandardMaterial {...FLANGE_PROPS} wireframe={getWireframe(`MountingFoot-${i}`)} />
              {getWireframe(`MountingFoot-${i}`) && <Edges threshold={15} color="#FF6600" />}
            </mesh>
            {[[-0.18, 0.25], [0.18, 0.25], [-0.18, -0.25], [0.18, -0.25]].map((pos, j) => (
              <mesh key={`hole-${j}`} position={[pos[0], -0.1, pos[1]]}>
                <cylinderGeometry args={[0.022, 0.022, 0.06, 12]} />
                <meshStandardMaterial {...BOLT_PROPS} wireframe={getWireframe(`MountingFoot-${i}`)} />
                {getWireframe(`MountingFoot-${i}`) && <Edges threshold={15} color="#FF6600" />}
              </mesh>
            ))}
          </group>
        </SelectableGroup>
      ))}

      {/* Tie Rods */}
      {[
        [0.42, 0.42],
        [-0.42, 0.42],
        [0.48, -0.35],
        [-0.48, -0.35],
      ].map((pos, i) => (
        <SelectableGroup
          key={`tie-rod-${i}`}
          name={`TieRod-${i}`}
          selectedName={selectedComponent}
          basePosition={[0.15, 0, 0]} // Tie rods are long, centered at 0.15 but with offsets
          isExploded={exploded}
          onClick={(e) => { e.stopPropagation(); handleComponentClick(`TieRod-${i}`, [0, 0, 0]); }}
        >
          <group>
            {/* Main tie rod shaft */}
            <mesh 
              position={[0, 0.15 + pos[1], pos[0]]} 
              rotation={[0, 0, Math.PI / 2]} 
              onPointerOver={(e) => { e.stopPropagation(); setHoveredInfo({ name: 'Tie Rod', position: [0, 0.15 + pos[1] + 0.3, pos[0]] }); }}
              onPointerOut={(e) => { e.stopPropagation(); setHoveredInfo(null); }}
            >
              <cylinderGeometry args={[0.026, 0.026, 5.5, 16]} />
              <meshStandardMaterial {...TIE_ROD_PROPS} wireframe={getWireframe(`TieRod-${i}`)} />
              {getWireframe(`TieRod-${i}`) && <Edges threshold={15} color="#FF6600" />}
            </mesh>
            
            {/* Surface texture grooves */}
            {Array.from({ length: 10 }).map((_, j) => (
              <mesh 
                key={`groove-${j}`}
                position={[-2.4 + (j * 0.48), 0.15 + pos[1], pos[0]]} 
                rotation={[0, 0, Math.PI / 2]} 
              >
                <cylinderGeometry args={[0.0265, 0.0265, 0.012, 16]} />
                <meshStandardMaterial color={0x4a5258} metalness={0.93} roughness={0.28} envMapIntensity={1.4} wireframe={getWireframe(`TieRod-${i}`)} />
                {getWireframe(`TieRod-${i}`) && <Edges threshold={15} color="#FF6600" />}
              </mesh>
            ))}
            
            {/* Threaded ends */}
            <mesh position={[-2.69, 0.15 + pos[1], pos[0]]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.028, 0.028, 0.32, 12]} />
              <meshStandardMaterial {...THREAD_PROPS} wireframe={getWireframe(`TieRod-${i}`)} />
              {getWireframe(`TieRod-${i}`) && <Edges threshold={15} color="#FF6600" />}
            </mesh>
            <mesh position={[2.69, 0.15 + pos[1], pos[0]]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.028, 0.028, 0.32, 12]} />
              <meshStandardMaterial {...THREAD_PROPS} wireframe={getWireframe(`TieRod-${i}`)} />
              {getWireframe(`TieRod-${i}`) && <Edges threshold={15} color="#FF6600" />}
            </mesh>
            
            {/* Hex nuts */}
            <mesh position={[-2.85, 0.15 + pos[1], pos[0]]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.052, 0.052, 0.065, 6]} />
              <meshStandardMaterial {...NUT_PROPS} wireframe={getWireframe(`TieRod-${i}`)} />
              {getWireframe(`TieRod-${i}`) && <Edges threshold={15} color="#FF6600" />}
            </mesh>
            <mesh position={[-2.76, 0.15 + pos[1], pos[0]]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.052, 0.052, 0.065, 6]} />
              <meshStandardMaterial {...NUT_PROPS} wireframe={getWireframe(`TieRod-${i}`)} />
              {getWireframe(`TieRod-${i}`) && <Edges threshold={15} color="#FF6600" />}
            </mesh>
            <mesh position={[2.85, 0.15 + pos[1], pos[0]]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.052, 0.052, 0.065, 6]} />
              <meshStandardMaterial {...NUT_PROPS} wireframe={getWireframe(`TieRod-${i}`)} />
              {getWireframe(`TieRod-${i}`) && <Edges threshold={15} color="#FF6600" />}
            </mesh>
            <mesh position={[2.76, 0.15 + pos[1], pos[0]]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.052, 0.052, 0.065, 6]} />
              <meshStandardMaterial {...NUT_PROPS} wireframe={getWireframe(`TieRod-${i}`)} />
              {getWireframe(`TieRod-${i}`) && <Edges threshold={15} color="#FF6600" />}
            </mesh>
          </group>
        </SelectableGroup>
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
