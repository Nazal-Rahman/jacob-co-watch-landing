"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

// Since we don't have the exact GLTF model for the Jacob & Co watch,
// we will create a high-fidelity placeholder that represents the structure.
function WatchPlaceholder() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        {/* Case */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[2.35, 2.35, 0.5, 64]} />
          <meshStandardMaterial color="#B76E79" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Bezel - Diamonds placeholder */}
        <mesh position={[0, 0.26, 0]}>
          <torusGeometry args={[2.2, 0.15, 32, 100]} />
          <meshPhysicalMaterial 
            color="#ffffff" 
            metalness={0.1} 
            roughness={0.05} 
            transmission={0.9} 
            thickness={1} 
            ior={2.4} 
          />
        </mesh>
        {/* Dial / Movement Skeleton */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[2.1, 2.1, 0.1, 64]} />
          <meshStandardMaterial color="#1E2124" metalness={0.8} roughness={0.4} />
        </mesh>
        {/* X Motif Bridges */}
        <mesh position={[0, 0.15, 0]} rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[4.2, 0.05, 0.4]} />
          <meshStandardMaterial color="#B76E79" metalness={1} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.15, 0]} rotation={[0, -Math.PI / 4, 0]}>
          <boxGeometry args={[4.2, 0.05, 0.4]} />
          <meshStandardMaterial color="#B76E79" metalness={1} roughness={0.2} />
        </mesh>
        {/* Hands */}
        <mesh position={[0, 0.2, 0]} rotation={[0, Math.PI / 6, 0]}>
          <boxGeometry args={[1.5, 0.02, 0.08]} />
          <meshStandardMaterial color="#DC143C" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.22, 0]} rotation={[0, -Math.PI / 3, 0]}>
          <boxGeometry args={[2, 0.02, 0.05]} />
          <meshStandardMaterial color="#DC143C" metalness={0.5} roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

export default function ThreeDScene() {
  return (
    <div className="w-full h-full absolute inset-0 z-0 mix-blend-screen pointer-events-none">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} intensity={1.5} angle={0.2} penumbra={1} castShadow />
        <spotLight position={[-10, 10, -10]} intensity={1} color="#B76E79" />
        <Suspense fallback={null}>
          <WatchPlaceholder />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
