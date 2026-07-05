'use client';

import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import { ReturnChannelCasing } from './return-channel-casing';
import { RealisticPumpFoot } from './realistic-pump-foot';
import { SelectableGroup } from './selectable-group';
import { InitialCameraAnimation } from './initial-camera-animation';
import { ModelEntranceAnimation } from './model-entrance-animation';
import { CameraController } from './camera-controller';
import { Button } from '@/components/ui/button';
import { Maximize2, Minimize2, Grid3x3, RotateCcw } from 'lucide-react';

export function Scene3D() {
  const [exploded, setExploded] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [focusTarget, setFocusTarget] = useState<[number, number, number] | null>(null);

  const handleComponentClick = (name: string | null, position?: [number, number, number]) => {
    if (selectedComponent === name) {
      // Deselect
      setSelectedComponent(null);
      setFocusTarget(null);
    } else {
      // Select
      setSelectedComponent(name);
      if (position) {
        setFocusTarget(position);
      }
    }
  };

  return (
    <>
      {/* Control Buttons */}
      <div className="absolute top-2 right-2 md:top-4 md:right-4 flex flex-col gap-2 z-10">
        <Button
          variant={exploded ? "default" : "outline"}
          onClick={() => {
            setExploded(!exploded);
            setSelectedComponent(null);
            setFocusTarget(null);
          }}
          className="w-28 md:w-32 lg:w-36 justify-start bg-background backdrop-blur-sm hover:bg-muted text-foreground text-xs md:text-sm px-2 md:px-3"
        >
          {exploded ? <Minimize2 className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" /> : <Maximize2 className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />}
          <span className="truncate">{exploded ? "Collapse" : "Explode"}</span>
        </Button>
        <Button
          variant={wireframe ? "default" : "outline"}
          onClick={() => setWireframe(!wireframe)}
          className="w-28 md:w-32 lg:w-36 justify-start bg-background backdrop-blur-sm hover:bg-muted text-foreground text-xs md:text-sm px-2 md:px-3"
        >
          <Grid3x3 className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
          <span className="truncate">{wireframe ? "Solid View" : "Wireframe View"}</span>
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setSelectedComponent(null);
            setFocusTarget(null);
          }}
          className="w-28 md:w-32 lg:w-36 justify-start bg-background backdrop-blur-sm hover:bg-muted text-foreground text-xs md:text-sm px-2 md:px-3"
        >
          <RotateCcw className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
          <span className="truncate">Reset View</span>
        </Button>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm p-4 rounded-lg border border-border z-10">
        <h3 className="font-semibold text-sm mb-2">Controls</h3>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Left click + drag to rotate</li>
          <li>• Right click + drag to pan</li>

          <li>• Hover over components for labels</li>
          <li>• Click components to focus</li>
        </ul>
      </div>

      {/* 3D Canvas */}
      <Canvas 
        gl={{ preserveDrawingBuffer: true }}
        onPointerMissed={() => {
        // Only reset if we are currently selecting something
        if (selectedComponent) {
          setSelectedComponent(null);
          setFocusTarget(null);
        }
      }}>
        <InitialCameraAnimation />
        <CameraController targetPosition={focusTarget} isExploded={exploded} />
        
        {/* Camera */}
        <PerspectiveCamera makeDefault position={[8, 3, 25]} fov={50} />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.2}
        />
        <directionalLight position={[-5, 5, -5]} intensity={0.5} />
        <spotLight position={[0, 10, 0]} intensity={0.3} angle={0.6} penumbra={1} />

        {/* Environment for reflections */}
        <Environment preset="city" />
        <color attach="background" args={['#000000']} />

        {/* Main Pump Assembly */}
        <ModelEntranceAnimation>
          <group position={[0, 0, 0]}>
            {/* Pump Foot */}
            <SelectableGroup
              name="PumpFoot"
              selectedName={selectedComponent}
              basePosition={[0, -0.97, 0]}
              onClick={(e) => { e.stopPropagation(); handleComponentClick('PumpFoot', [0, -0.97, 0]); }}
            >
              <RealisticPumpFoot 
                wireframe={wireframe || (selectedComponent !== null && selectedComponent !== 'PumpFoot')}
              />
            </SelectableGroup>
            
            {/* Return Channel Casing with all internal components */}
            <ReturnChannelCasing 
              exploded={exploded} 
              wireframe={wireframe}
              selectedComponent={selectedComponent}
              onComponentClick={handleComponentClick}
            />
          </group>
        </ModelEntranceAnimation>

        {/* Camera Controls */}
        <OrbitControls
          makeDefault
          enableDamping
          enableZoom={false}
          dampingFactor={0.05}
          minDistance={0.5}
          maxDistance={20}
          maxPolarAngle={Math.PI / 1.8}
        />
      </Canvas>
    </>
  );
}
