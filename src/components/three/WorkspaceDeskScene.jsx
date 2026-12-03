import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function DeskSetup({ onAction }) {
  const groupRef = useRef(null);
  const techOrbRef = useRef(null);
  const [hovered, setHovered] = useState('');

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = state.pointer.x * 0.16;
      groupRef.current.rotation.x = 0.24 + state.pointer.y * 0.08;
    }
    if (techOrbRef.current) {
      techOrbRef.current.rotation.y += delta * 0.65;
      techOrbRef.current.position.y = 0.55 + Math.sin(t * 1.8) * 0.08;
    }
  });

  const interactiveProps = (id) => ({
    onClick: (e) => {
      e.stopPropagation();
      onAction(id);
    },
    onPointerOver: (e) => {
      e.stopPropagation();
      setHovered(id);
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: () => {
      setHovered('');
      document.body.style.cursor = 'auto';
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 4]} intensity={1.3} color="#82A6FF" />
      <pointLight position={[-3, 2, 3]} intensity={1.1} color="#5B8CFF" />
      <pointLight position={[2.5, 1.5, 2]} intensity={0.8} color="#8B5CF6" />

      {/* Desk Surface */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[4.8, 0.12, 2.4]} />
        <meshStandardMaterial color="#141821" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* 3D Laptop (Projects) */}
      <group position={[-0.95, 0.04, 0.2]} {...interactiveProps('projects')}>
        <mesh>
          <boxGeometry args={[1.1, 0.05, 0.78]} />
          <meshStandardMaterial color={hovered === 'projects' ? '#5B8CFF' : '#272D39'} metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.36, -0.36]} rotation={[-0.22, 0, 0]}>
          <boxGeometry args={[1.08, 0.68, 0.04]} />
          <meshStandardMaterial color={hovered === 'projects' ? '#82A6FF' : '#1D2330'} metalness={0.6} roughness={0.3} />
        </mesh>
      </group>

      {/* Floating Monitor (Terminal) */}
      <group position={[0.45, 0.55, -0.45]} {...interactiveProps('terminal')}>
        <mesh>
          <boxGeometry args={[1.65, 0.95, 0.06]} />
          <meshStandardMaterial color={hovered === 'terminal' ? '#5B8CFF' : '#1D2330'} metalness={0.65} roughness={0.28} />
        </mesh>
        <mesh position={[0, -0.52, 0]}>
          <cylinderGeometry args={[0.06, 0.1, 0.35, 16]} />
          <meshStandardMaterial color="#272D39" metalness={0.8} roughness={0.25} />
        </mesh>
      </group>

      {/* Keyboard */}
      <mesh position={[0.45, 0.02, 0.35]} {...interactiveProps('terminal')}>
        <boxGeometry args={[1.15, 0.04, 0.42]} />
        <meshStandardMaterial color="#202631" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Floating Tech Core (Skills) */}
      <mesh ref={techOrbRef} position={[1.75, 0.55, 0.1]} {...interactiveProps('skills')}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial
          color={hovered === 'skills' ? '#82A6FF' : '#5B8CFF'}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Resume Tablet (Resume) */}
      <mesh position={[-1.85, 0.03, 0.35]} rotation={[0, 0.25, 0]} {...interactiveProps('resume')}>
        <boxGeometry args={[0.5, 0.04, 0.68]} />
        <meshStandardMaterial color={hovered === 'resume' ? '#8B5CF6' : '#272D39'} metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Communication Beacon (Contact) */}
      <mesh position={[1.75, 0.14, 0.72]} {...interactiveProps('contact')}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color={hovered === 'contact' ? '#82A6FF' : '#8B5CF6'} metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function WorkspaceDeskScene({ onAction }) {
  return (
    <div style={{ width: '100%', height: '340px', position: 'relative' }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.45, 4.7], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <DeskSetup onAction={onAction} />
      </Canvas>
      <div
        style={{
          position: 'absolute',
          bottom: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          color: 'var(--text-dim)',
          background: 'var(--bg-surface)',
          padding: '0.22rem 0.7rem',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--border-subtle)',
          whiteSpace: 'nowrap',
          pointerEvents: 'none'
        }}
      >
        Click 3D Laptop • Monitor • Tech Core • Resume • Beacon
      </div>
    </div>
  );
}
