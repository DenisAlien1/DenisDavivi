
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Cylinder, Stars, Environment, Box } from '@react-three/drei';
import * as THREE from 'three';

// Represents a dye droplet or molecule
const DyeDroplet = ({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      // Liquid movement
      ref.current.position.y = position[1] + Math.sin(t * 1.5 + position[0]) * 0.3;
      ref.current.rotation.x = t * 0.2;
    }
  });

  return (
    <Sphere ref={ref} args={[1, 64, 64]} position={position} scale={scale}>
      <MeshDistortMaterial
        color={color}
        envMapIntensity={2}
        clearcoat={1}
        clearcoatRoughness={0.1}
        metalness={0.1}
        roughness={0.2}
        distort={0.5} // High distortion for liquid effect
        speed={2}
      />
    </Sphere>
  );
};

const FiberStrand = ({ position, rotation, color }: { position: [number, number, number]; rotation: [number, number, number]; color: string }) => {
    return (
        <Cylinder args={[0.1, 0.1, 8, 32]} position={position} rotation={rotation}>
            <meshStandardMaterial color={color} roughness={0.6} metalness={0.1} />
        </Cylinder>
    )
}

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <pointLight position={[-10, -10, -5]} intensity={1} color="#4338ca" />
        
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            {/* Cyan Droplet */}
          <DyeDroplet position={[0, 0, 0]} color="#06b6d4" scale={1.3} />
        </Float>
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
           {/* Magenta Droplet */}
           <DyeDroplet position={[-2.5, 1, -2]} color="#d946ef" scale={0.8} />
           {/* Yellow/Gold Droplet */}
           <DyeDroplet position={[2.5, -1, -2]} color="#eab308" scale={0.9} />
        </Float>

        {/* Abstract Fiber Lines in background */}
        <group position={[0,0,-10]} rotation={[0,0,Math.PI/4]}>
             <Cylinder args={[0.05, 0.05, 20, 16]} position={[-2,0,0]} rotation={[0,0,0]} >
                <meshBasicMaterial color="#e5e7eb" transparent opacity={0.2} />
             </Cylinder>
             <Cylinder args={[0.05, 0.05, 20, 16]} position={[2,0,0]} rotation={[0,0,0]} >
                <meshBasicMaterial color="#e5e7eb" transparent opacity={0.2} />
             </Cylinder>
        </group>

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
};

export const FiberScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1} />
        <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={2} color="#ffffff" />
        <Environment preset="city" />
        
        <Float rotationIntensity={0.2} floatIntensity={0.2} speed={1}>
          <group rotation={[0, 0, Math.PI / 4]} position={[0, 0, 0]}>
            {/* Interwoven Fibers */}
            <FiberStrand position={[-0.5, 0, 0]} rotation={[0, 0, 0]} color="#f3f4f6" />
            <FiberStrand position={[0.5, 0, 0]} rotation={[0, 0, 0]} color="#f3f4f6" />
            
            {/* Cross fibers */}
            <FiberStrand position={[0, 0, 0.2]} rotation={[0, 0, 0.2]} color="#e5e7eb" />
            
            {/* Dye Molecules attached */}
            <Sphere args={[0.15, 16, 16]} position={[-0.6, 1, 0.15]}>
                <meshStandardMaterial color="#1E3A8A" />
            </Sphere>
            <Sphere args={[0.15, 16, 16]} position={[0.6, -0.5, 0.15]}>
                <meshStandardMaterial color="#1E3A8A" />
            </Sphere>
            <Sphere args={[0.15, 16, 16]} position={[-0.5, -1.5, -0.1]}>
                <meshStandardMaterial color="#1E3A8A" />
            </Sphere>

             {/* Microscopic water particles */}
             {[...Array(20)].map((_, i) => (
                 <Sphere key={i} args={[0.03, 8, 8]} position={[Math.random()*4 -2, Math.random()*6 -3, Math.random()*2]} >
                     <meshStandardMaterial color="#a5f3fc" transparent opacity={0.6} />
                 </Sphere>
             ))}
          </group>
        </Float>
      </Canvas>
    </div>
  );
}
