import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';

interface AnimatedSphereProps {
  position: [number, number, number];
  scale: number;
  speed: number;
  rotationAxis: [number, number, number];
  emissiveIntensity: number;
  floatSpeed: number;
  floatDistance: number;
}

function AnimatedSphere({ 
  position, 
  scale, 
  speed, 
  rotationAxis,
  emissiveIntensity,
  floatSpeed,
  floatDistance
}: AnimatedSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialPosition = useRef(position);
  const time = useRef(0);

  useFrame(() => {
    if (meshRef.current) {
      // Rotation
      meshRef.current.rotation.x += speed * rotationAxis[0];
      meshRef.current.rotation.y += speed * rotationAxis[1];
      meshRef.current.rotation.z += speed * rotationAxis[2];

      // Smooth floating motion with sine waves
      time.current += floatSpeed;
      meshRef.current.position.x = initialPosition.current[0] + Math.sin(time.current * 0.5) * floatDistance;
      meshRef.current.position.y = initialPosition.current[1] + Math.cos(time.current * 0.3) * floatDistance * 0.8;
      meshRef.current.position.z = initialPosition.current[2] + Math.sin(time.current * 0.4) * floatDistance * 0.5;
    }
  });

  return (
    <Sphere
      ref={meshRef}
      position={position}
      scale={scale}
      args={[1, 64, 64]}
    >
      <meshStandardMaterial
        color="#0088ff"
        emissive="#0088ff"
        emissiveIntensity={emissiveIntensity}
        metalness={0.8}
        roughness={0.2}
        wireframe={false}
      />
    </Sphere>
  );
}

export function AnimatedBackground() {
  const spheres = [
    { position: [0, 0, 0] as [number, number, number], scale: 1, speed: 0.002, rotationAxis: [0.1, 0.2, 0.05] as [number, number, number], emissiveIntensity: 0.8, floatSpeed: 0.002, floatDistance: 3 },
    { position: [8, -5, -3] as [number, number, number], scale: 0.6, speed: 0.0015, rotationAxis: [0.15, 0.1, 0.2] as [number, number, number], emissiveIntensity: 0.6, floatSpeed: 0.0025, floatDistance: 2 },
    { position: [-8, 5, -2] as [number, number, number], scale: 0.8, speed: 0.0018, rotationAxis: [0.2, 0.15, 0.1] as [number, number, number], emissiveIntensity: 0.7, floatSpeed: 0.003, floatDistance: 2.5 },
    { position: [0, -8, 1] as [number, number, number], scale: 0.7, speed: 0.0012, rotationAxis: [0.05, 0.25, 0.1] as [number, number, number], emissiveIntensity: 0.65, floatSpeed: 0.0028, floatDistance: 1.8 },
  ];

  return (
    <Canvas className="absolute inset-0 w-full h-full" dpr={typeof window !== 'undefined' ? window.devicePixelRatio : 1}>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, 10]} intensity={0.4} color="#0088ff" />

      {spheres.map((sphere, index) => (
        <AnimatedSphere key={index} {...sphere} />
      ))}
    </Canvas>
  );
}
