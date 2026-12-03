import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ClubNetwork({ clubs, selectedId, onSelectClub }) {
  const groupRef = useRef(null);

  const nodePositions = useMemo(() => {
    const radius = 2.45;
    return clubs.map((_, idx) => {
      const angle = (idx / clubs.length) * Math.PI * 2;
      return [
        Math.cos(angle) * radius,
        Math.sin(angle * 2) * 0.32,
        Math.sin(angle) * radius
      ];
    });
  }, [clubs]);

  const lineGeometries = useMemo(() => {
    return nodePositions.map((pos) => {
      const geom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(pos[0], pos[1], pos[2])
      ]);
      return geom;
    });
  }, [nodePositions]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
      groupRef.current.rotation.x = 0.22 + state.pointer.y * 0.12;
      groupRef.current.rotation.z = state.pointer.x * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 6, 5]} intensity={1.3} color="#82A6FF" />
      <pointLight position={[-4, -3, 3]} intensity={1.1} color="#5B8CFF" />

      {/* Central Metallic CISC PRESIDENT Sphere */}
      <mesh>
        <sphereGeometry args={[0.62, 32, 32]} />
        <meshStandardMaterial
          color="#5B8CFF"
          metalness={0.88}
          roughness={0.2}
        />
      </mesh>

      {/* Orbital Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.45, 0.015, 16, 96]} />
        <meshStandardMaterial color="#82A6FF" metalness={0.7} roughness={0.3} transparent opacity={0.45} />
      </mesh>

      {/* 7 Interconnected Club Nodes */}
      {clubs.map((club, idx) => {
        const pos = nodePositions[idx];
        const isSelected = club.id === selectedId;
        return (
          <group key={club.id}>
            <line geometry={lineGeometries[idx]}>
              <lineBasicMaterial
                color={isSelected ? '#82A6FF' : '#5B8CFF'}
                transparent
                opacity={isSelected ? 0.9 : 0.35}
              />
            </line>
            <mesh
              position={pos}
              scale={isSelected ? 1.32 : 1}
              onClick={(e) => {
                e.stopPropagation();
                onSelectClub(club);
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
            >
              <icosahedronGeometry args={[0.24, 1]} />
              <meshStandardMaterial
                color={isSelected ? '#82A6FF' : club.configurable ? '#687182' : '#2457F5'}
                metalness={0.75}
                roughness={0.25}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function CiscNetworkScene({ clubs, selectedId, onSelectClub }) {
  return (
    <div style={{ width: '100%', height: '340px', position: 'relative' }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.2, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ClubNetwork
          clubs={clubs}
          selectedId={selectedId}
          onSelectClub={onSelectClub}
        />
      </Canvas>
      <div
        style={{
          position: 'absolute',
          bottom: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: 'var(--text-dim)',
          pointerEvents: 'none',
          background: 'var(--bg-surface)',
          padding: '0.2rem 0.65rem',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--border-subtle)'
        }}
      >
        CISC PRESIDENT • Click any 3D node
      </div>
    </div>
  );
}
