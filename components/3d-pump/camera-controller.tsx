import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useRef, useEffect, useState } from 'react';

interface CameraControllerProps {
  targetPosition: [number, number, number] | null;
  isExploded: boolean;
}

export function CameraController({ targetPosition }: CameraControllerProps) {
  const { camera, controls } = useThree();
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Store the "Home" state (position before any zoom)
  const homePos = useRef<THREE.Vector3 | null>(null);
  const homeTarget = useRef<THREE.Vector3 | null>(null);

  // Animation state
  const startTime = useRef(0);
  const duration = 1.2; // Slightly longer for smoothness
  
  const startPos = useRef(new THREE.Vector3());
  const startTarget = useRef(new THREE.Vector3());
  const endPos = useRef(new THREE.Vector3());
  const endTarget = useRef(new THREE.Vector3());

  useEffect(() => {
    if (!controls) return;
    const orbitControls = controls as any;

    if (targetPosition) {
      // ZOOM IN
      
      // If this is the first zoom, save home
      if (!homePos.current) {
        homePos.current = camera.position.clone();
        homeTarget.current = orbitControls.target.clone();
      }

      // Setup animation
      startPos.current.copy(camera.position);
      startTarget.current.copy(orbitControls.target);
      
      const targetVec = new THREE.Vector3(...targetPosition);
      endTarget.current.copy(targetVec);
      
      // Offset: Position camera to the side (Z-axis) and slightly up
      // This gives a good view of the components which are mostly arranged along X-axis
      const offset = new THREE.Vector3(0, 0.5, 2.5); 
      endPos.current.copy(targetVec).add(offset);

      startTime.current = performance.now();
      setIsAnimating(true);
      orbitControls.enabled = false;

    } else {
      // RESET / ZOOM OUT
      
      if (homePos.current && homeTarget.current) {
        // Animate back to home
        startPos.current.copy(camera.position);
        startTarget.current.copy(orbitControls.target);
        
        endPos.current.copy(homePos.current);
        endTarget.current.copy(homeTarget.current);
        
        startTime.current = performance.now();
        setIsAnimating(true);
        orbitControls.enabled = false;
        
        // Clear home so we don't loop or get stuck
        homePos.current = null;
        homeTarget.current = null;
      }
    }
  }, [targetPosition, controls, camera]);

  useFrame(() => {
    if (!isAnimating || !controls) return;
    
    const orbitControls = controls as any;
    const now = performance.now();
    const elapsed = (now - startTime.current) / 1000;
    
    if (elapsed >= duration) {
      // Animation finished
      camera.position.copy(endPos.current);
      orbitControls.target.copy(endTarget.current);
      orbitControls.update();
      
      setIsAnimating(false);
      orbitControls.enabled = true;
      return;
    }

    const t = elapsed / duration;
    // Cubic ease-in-out
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    camera.position.lerpVectors(startPos.current, endPos.current, ease);
    orbitControls.target.lerpVectors(startTarget.current, endTarget.current, ease);
    orbitControls.update();
  });

  return null;
}
