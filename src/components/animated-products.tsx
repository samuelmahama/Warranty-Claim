import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingProductProps {
  position: [number, number, number];
  scale: number;
  speed: number;
  rotationAxis: [number, number, number];
  floatSpeed: number;
  floatDistance: number;
  imageSrc: string;
}

function FloatingProductMesh({
  position,
  scale,
  speed,
  rotationAxis,
  floatSpeed,
  floatDistance,
  imageSrc,
}: FloatingProductProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const initialPosition = useRef(position);
  const time = useRef(0);

  useEffect(() => {
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      imageSrc,
      (loadedTexture) => {
        loadedTexture.magFilter = THREE.LinearFilter;
        loadedTexture.minFilter = THREE.LinearFilter;
        setTexture(loadedTexture);
      },
      undefined,
      (error) => {
        console.error(`Failed to load texture: ${imageSrc}`, error);
      }
    );
  }, [imageSrc]);

  useFrame(() => {
    if (meshRef.current) {
      // Smooth rotation
      meshRef.current.rotation.x += speed * rotationAxis[0];
      meshRef.current.rotation.y += speed * rotationAxis[1];
      meshRef.current.rotation.z += speed * rotationAxis[2];

      // Smooth floating motion with sine waves (same as AnimatedBackground)
      time.current += floatSpeed;
      meshRef.current.position.x =
        initialPosition.current[0] + Math.sin(time.current * 0.5) * floatDistance;
      meshRef.current.position.y =
        initialPosition.current[1] + Math.cos(time.current * 0.3) * floatDistance * 0.8;
      meshRef.current.position.z =
        initialPosition.current[2] + Math.sin(time.current * 0.4) * floatDistance * 0.5;
    }
  });

  if (!texture) return null;

  return (
    <mesh ref={meshRef} position={position} scale={scale} castShadow receiveShadow>
      <planeGeometry args={[4, 4]} />
      <meshBasicMaterial
        map={texture}
        toneMapped={false}
        side={THREE.DoubleSide}
        transparent={true}
      />
    </mesh>
  );
}

export function AnimatedProducts() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const products = [
    {
      position: [10, 8, -5] as [number, number, number],
      scale: 2.0,
      speed: 0.0008,
      rotationAxis: [0.15, 0.3, 0.1] as [number, number, number],
      floatSpeed: 0.003,
      floatDistance: -9.5,
      imageSrc: '/products/printer.png',
      imageAlt: 'Printer',
    },
    {
      position: [-10, -8, -5] as [number, number, number],
      scale: 2.0,
      speed: 0.0009,
      rotationAxis: [0.25, 0.2, 0.15] as [number, number, number],
      floatSpeed: 0.0025,
      floatDistance: 2.0,
      imageSrc: '/products/laptop.png',
      imageAlt: 'Laptop',
    },
    {
      position: [8, -10, -4] as [number, number, number],
      scale: 3.0,
      speed: 0.0007,
      rotationAxis: [0.1, 0.25, 0.2] as [number, number, number],
      floatSpeed: 0.0032,
      floatDistance: -7.8,
      imageSrc: '/products/monitor.png',
      imageAlt: 'Monitor',
    },
    {
      position: [-8, 6, -4] as [number, number, number],
      scale: 1.5,
      speed: 0.0011,
      rotationAxis: [0.2, 0.15, 0.25] as [number, number, number],
      floatSpeed: 0.0028,
      floatDistance: 2.2,
      imageSrc: '/products/airpods.png',
      imageAlt: 'AirPods',
    },
    {
      position: [12, -5, -4] as [number, number, number],
      scale: 0.9,
      speed: 0.0013,
      rotationAxis: [0.18, 0.22, 0.12] as [number, number, number],
      floatSpeed: 0.0031,
      floatDistance: -3.9,
      imageSrc: '/products/vacuum.png',
      imageAlt: 'Vacuum',
    },
    {
      position: [-10, -2, -5] as [number, number, number],
      scale: 1.1,
      speed: 0.0010,
      rotationAxis: [0.12, 0.28, 0.14] as [number, number, number],
      floatSpeed: 0.0026,
      floatDistance: 2.3,
      imageSrc: '/products/refrigerator.png',
      imageAlt: 'Refrigerator',
    },
  ];

  if (!isClient) {
    return <div className="w-full h-full bg-[#0a0e27]" />;
  }

  return (
    <Canvas
      className="absolute inset-0 w-full h-full"
      dpr={typeof window !== 'undefined' ? window.devicePixelRatio : 1}
      style={{ position: 'absolute', top: 0, left: 0 }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, 10]} intensity={0.4} color="#0088ff" />

      {products.map((product, index) => (
        <FloatingProductMesh key={index} {...product} />
      ))}
    </Canvas>
  );
}
