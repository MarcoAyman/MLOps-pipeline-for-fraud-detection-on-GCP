import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Line, Preload, Stars } from '@react-three/drei';
import * as THREE from 'three';

const ParticleNetwork = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  // Generate random points for nodes
  const count = 40;
  const nodes = useMemo(() => {
    return Array.from({ length: count }, () => [
      (Math.random() - 0.5) * 15,
      (Math.random() - 0.5) * 15,
      (Math.random() - 0.5) * 15
    ] as [number, number, number]);
  }, []);

  // Generate lines between close nodes
  const lines = useMemo(() => {
    const linesArr = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const p1 = new THREE.Vector3(...nodes[i]);
        const p2 = new THREE.Vector3(...nodes[j]);
        if (p1.distanceTo(p2) < 4.5) {
          linesArr.push([p1, p2]);
        }
      }
    }
    return linesArr;
  }, [nodes]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      groupRef.current.rotation.x = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((pos, i) => (
        <Sphere key={i} position={pos} args={[0.08, 16, 16]}>
          <meshBasicMaterial color="#4285F4" opacity={0.6} transparent />
        </Sphere>
      ))}
      {lines.map((line, i) => (
        <Line 
          key={i}
          points={[line[0], line[1]] as [THREE.Vector3, THREE.Vector3]} 
          color="#212A38" 
          lineWidth={1}
          transparent
          opacity={0.3}
        />
      ))}
    </group>
  );
};

export const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <fog attach="fog" args={['#0B0E14', 5, 20]} />
        <Stars radius={50} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
        <ParticleNetwork />
        <Preload all />
      </Canvas>
    </div>
  );
};
