import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function MetallicOrb({ pointer }) {
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.22;
      outerRingRef.current.rotation.x = 0.45 + pointer.y * 0.25 + Math.sin(t * 0.5) * 0.05;
      outerRingRef.current.rotation.y = pointer.x * 0.35;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.16;
      innerRingRef.current.rotation.y = -0.35 + pointer.x * 0.2;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 4, 5]} intensity={1.4} color="#82A6FF" />
      <pointLight position={[-3, -2, 3]} intensity={1.2} color="#5B8CFF" />

      {/* Outer Metallic Cobalt Ring */}
      <mesh ref={outerRingRef} position={[0, 0, -0.2]}>
        <torusGeometry args={[2.15, 0.045, 24, 96]} />
        <meshStandardMaterial
          color="#5B8CFF"
          metalness={0.88}
          roughness={0.22}
        />
      </mesh>

      {/* Inner Secondary Slate Ring */}
      <mesh ref={innerRingRef} position={[0, 0, -0.5]}>
        <torusGeometry args={[1.65, 0.028, 20, 80]} />
        <meshStandardMaterial
          color="#82A6FF"
          metalness={0.85}
          roughness={0.28}
        />
      </mesh>
    </group>
  );
}

export default function HeroOrbScene({ pointer = { x: 0, y: 0 } }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: '-28px',
        pointerEvents: 'none',
        zIndex: 0
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <MetallicOrb pointer={pointer} />
      </Canvas>
    </div>
  );
}
