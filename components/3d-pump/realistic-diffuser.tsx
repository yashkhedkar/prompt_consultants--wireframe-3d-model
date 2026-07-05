import { useRef, useMemo } from 'react';
import { Mesh, Group, CanvasTexture } from 'three';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';

// Function to create a metallic texture with wear patterns
const createMetallicTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Base metallic surface
  const gradient = ctx.createLinearGradient(0, 0, 512, 512);
  gradient.addColorStop(0, '#e8e8ec');
  gradient.addColorStop(0.5, '#d9d9dd');
  gradient.addColorStop(1, '#e8e8ec');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);

  // Add wear patterns and scratches
  ctx.strokeStyle = 'rgba(100, 100, 100, 0.1)';
  ctx.lineWidth = 0.5;
  for (let i = 0; i < 100; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const length = Math.random() * 50 + 10;
    const angle = Math.random() * Math.PI;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    ctx.stroke();
  }

  // Add subtle imperfections
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  for (let i = 0; i < 150; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const size = Math.random() * 2 + 0.5;
    ctx.fillRect(x, y, size, size);
  }

  const texture = new CanvasTexture(canvas);
  return texture;
};

interface DiffuserProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  onClick?: () => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
  isSelected?: boolean;
  isHovered?: boolean;
  wireframe?: boolean;
}

export const RealisticDiffuser = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  onClick,
  onPointerOver,
  onPointerOut,
  isSelected = false,
  isHovered = false,
  wireframe = false
}: DiffuserProps) => {
  const groupRef = useRef<Group>(null);
  const metallicTexture = useMemo(() => createMetallicTexture(), []);

  // Diffuser parameters
  const innerRadius = 0.25;
  const outerRadius = 0.62;
  const thickness = 0.2;
  const numberOfVanes = 8;
  const segments = 16;

  // Realistic polished silver/chrome colors (matching real diffuser images)
  const baseColor = isSelected || isHovered ? "#fbbf24" : "#c8d0d8";
  const vaneColor = isSelected || isHovered ? "#fbbf24" : "#c8d0d8";
  const detailColor = isSelected || isHovered ? "#fbbf24" : "#c8d0d8";
  const darkSteelColor = isSelected || isHovered ? "#fbbf24" : "#c8d0d8";

  const emissive = isSelected ? "#fbbf24" : "#000000";
  const emissiveIntensity = isSelected ? 0.8 : 0;

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Main diffuser body - outer ring (Hollow) */}
      <mesh
        onClick={onClick}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, thickness / 2, 0]}
      >
        <extrudeGeometry args={[
          (() => {
            const shape = new THREE.Shape();
            shape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);
            const hole = new THREE.Path();
            hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
            shape.holes.push(hole);
            return shape;
          })(),
          { depth: thickness, bevelEnabled: false, curveSegments: 16 }
        ]} />
        <meshStandardMaterial
          color={baseColor}
          metalness={0.85}
          roughness={0.18}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          wireframe={wireframe}
        />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Inner hub - sized for shaft clearance (Hollow) */}
      <mesh
        onClick={onClick}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, thickness * 1.1 / 2, 0]}
      >
        <extrudeGeometry args={[
          (() => {
            const shape = new THREE.Shape();
            shape.absarc(0, 0, innerRadius, 0, Math.PI * 2, false);
            const hole = new THREE.Path();
            hole.absarc(0, 0, 0.075, 0, Math.PI * 2, true);
            shape.holes.push(hole);
            return shape;
          })(),
          { depth: thickness * 1.1, bevelEnabled: false, curveSegments: 16 }
        ]} />
        <meshStandardMaterial
          color={darkSteelColor}
          metalness={0.80}
          roughness={0.20}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          wireframe={wireframe}
        />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Diffuser vanes - curved channels */}
      {Array.from({ length: numberOfVanes }).map((_, i) => {
        const angle = (i * Math.PI * 2) / numberOfVanes;
        const midRadius = (innerRadius + outerRadius) / 2;
        const vaneLength = outerRadius - innerRadius;

        return (
          <group key={`vane-${i}`} rotation={[0, angle, 0]}>
            {/* Main vane blade - primary flow guide */}
            <mesh
              position={[midRadius, 0, 0]}
              onClick={onClick}
              onPointerOver={onPointerOver}
              onPointerOut={onPointerOut}
            >
              <boxGeometry args={[vaneLength, thickness * 0.95, 0.04]} />
              <meshStandardMaterial
                color={vaneColor}
                metalness={0.82}
                roughness={0.20}
                emissive={emissive}
                emissiveIntensity={isSelected ? 0.6 : 0}
                side={THREE.DoubleSide}
                wireframe={wireframe}
              />
              {wireframe && <Edges threshold={15} color="#FF6600" />}
            </mesh>

            {/* Curved guide vane - creates the diffusing channel */}
            <mesh
              position={[midRadius + 0.05, 0, 0.03]}
              rotation={[0, 0.12, 0]}
              onClick={onClick}
              onPointerOver={onPointerOver}
              onPointerOut={onPointerOut}
            >
              <boxGeometry args={[vaneLength * 0.9, thickness * 0.92, 0.025]} />
              <meshStandardMaterial
                color={vaneColor}
                metalness={0.82}
                roughness={0.20}
                emissive={emissive}
                emissiveIntensity={isSelected ? 0.5 : 0}
                side={THREE.DoubleSide}
                wireframe={wireframe}
              />
              {wireframe && <Edges threshold={15} color="#FF6600" />}
            </mesh>

            {/* Secondary curved surface for better flow control */}
            <mesh
              position={[midRadius + 0.03, 0, -0.025]}
              rotation={[0, -0.08, 0]}
              onClick={onClick}
              onPointerOver={onPointerOver}
              onPointerOut={onPointerOut}
            >
              <boxGeometry args={[vaneLength * 0.85, thickness * 0.88, 0.02]} />
              <meshStandardMaterial
                color={vaneColor}
                metalness={0.80}
                roughness={0.22}
                emissive={emissive}
                emissiveIntensity={isSelected ? 0.4 : 0}
                side={THREE.DoubleSide}
                wireframe={wireframe}
              />
              {wireframe && <Edges threshold={15} color="#FF6600" />}
            </mesh>

            {/* Flow channel ribs - structural detail */}
            {[0.5].map((t, idx) => {
              const r = innerRadius + vaneLength * t;
              return (
                <mesh
                  key={`rib-${idx}`}
                  position={[r, 0, 0.018]}
                  onClick={onClick}
                  onPointerOver={onPointerOver}
                  onPointerOut={onPointerOut}
                >
                  <cylinderGeometry args={[0.012, 0.012, thickness * 0.85, 6]} />
                  <meshStandardMaterial
                    color={detailColor}
                    metalness={0.84}
                    roughness={0.18}
                    wireframe={wireframe}
                  />
                </mesh>
              );
            })}

            {/* Vane root reinforcement */}
            <mesh
              position={[innerRadius + 0.08, 0, 0]}
              onClick={onClick}
              onPointerOver={onPointerOver}
              onPointerOut={onPointerOut}
            >
              <boxGeometry args={[0.08, thickness * 0.95, 0.05]} />
              <meshStandardMaterial
                color={isSelected || isHovered ? "#fbbf24" : darkSteelColor}
                metalness={0.82}
                roughness={0.20}
                wireframe={wireframe}
              />
            </mesh>

            {/* Vane tip detail */}
            <mesh
              position={[outerRadius - 0.06, 0, 0]}
              onClick={onClick}
              onPointerOver={onPointerOver}
              onPointerOut={onPointerOut}
            >
              <boxGeometry args={[0.06, thickness * 0.92, 0.045]} />
              <meshStandardMaterial
                color={vaneColor}
                metalness={0.82}
                roughness={0.20}
                wireframe={wireframe}
              />
            </mesh>
          </group>
        );
      })}

      {/* Mounting holes around outer edge */}
      {Array.from({ length: 4 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 4;
        const holeRadius = outerRadius * 0.85;

        return (
          <mesh
            key={`hole-${i}`}
            position={[
              Math.cos(angle) * holeRadius,
              0,
              Math.sin(angle) * holeRadius
            ]}
            onClick={onClick}
            onPointerOver={onPointerOver}
            onPointerOut={onPointerOut}
          >
            <cylinderGeometry args={[0.025, 0.025, thickness * 1.2, 6]} />
            <meshStandardMaterial
              color="#b0b0b5"
              metalness={0.80}
              roughness={0.22}
              wireframe={wireframe}
            />
            {wireframe && <Edges threshold={15} color="#FF6600" />}
          </mesh>
        );
      })}

      {/* Surface detail - outer ring */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        onClick={onClick}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
      >
        <torusGeometry args={[outerRadius * 0.95, 0.008, 6, 24]} />
        <meshStandardMaterial
          color={isSelected || isHovered ? "#fbbf24" : "#e8e8ec"}
          metalness={0.84}
          roughness={0.18}
          wireframe={wireframe}
        />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Surface detail - inner ring */}
      <mesh
        position={[0, 0, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        onClick={onClick}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
      >
        <torusGeometry args={[innerRadius * 1.1, 0.006, 6, 24]} />
        <meshStandardMaterial
          color={isSelected || isHovered ? "#fbbf24" : "#e8e8ec"}
          metalness={0.84}
          roughness={0.18}
          wireframe={wireframe}
        />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Front face detail ring */}
      <mesh
        position={[0, thickness / 2 + 0.002, 0]}
        onClick={onClick}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
      >
        <cylinderGeometry args={[outerRadius * 0.92, outerRadius * 0.92, 0.01, 16]} />
        <meshStandardMaterial
          color={isSelected || isHovered ? "#fbbf24" : "#d9d9dd"}
          metalness={0.82}
          roughness={0.20}
          wireframe={wireframe}
        />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Back face detail ring */}
      <mesh
        position={[0, -thickness / 2 - 0.002, 0]}
        onClick={onClick}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
      >
        <cylinderGeometry args={[outerRadius * 0.92, outerRadius * 0.92, 0.01, 16]} />
        <meshStandardMaterial
          color={isSelected || isHovered ? "#fbbf24" : "#d9d9dd"}
          metalness={0.82}
          roughness={0.20}
          wireframe={wireframe}
        />
        {wireframe && <Edges threshold={15} color="#FF6600" />}
      </mesh>

      {/* Center alignment marks */}
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle, i) => {
        const markRadius = outerRadius * 0.88;
        return (
          <mesh
            key={`mark-${i}`}
            position={[
              Math.cos(angle) * markRadius,
              thickness / 2 + 0.003,
              Math.sin(angle) * markRadius
            ]}
            rotation={[0, angle, 0]}
            onClick={onClick}
            onPointerOver={onPointerOver}
            onPointerOut={onPointerOut}
          >
            <boxGeometry args={[0.02, 0.005, 0.06]} />
            <meshStandardMaterial
              color="#fbbf24"
              metalness={0.95}
              roughness={0.1}
              emissive="#fbbf24"
              emissiveIntensity={0.3}
              wireframe={wireframe}
            />
            {wireframe && <Edges threshold={15} color="#FF6600" />}
          </mesh>
        );
      })}
    </group>
  );
};
