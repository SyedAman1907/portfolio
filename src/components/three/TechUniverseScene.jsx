import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

const CLUSTER_COLORS = {
  programming: '#5B8CFF',
  frontend: '#82A6FF',
  backend: '#8B5CF6',
  databases: '#38BDF8',
  tools: '#60A5FA',
  ai: '#A78BFA',
  professional: '#94A3B8'
};

function UniverseNodes({ items, selectedName, onSelect }) {
  const groupRef = useRef(null);

  const nodes = useMemo(() => {
    return items.slice(0, 18).map((item, idx) => {
      const phi = Math.acos(-1 + (2 * idx) / Math.min(items.length, 18));
      const theta = Math.sqrt(Math.min(items.length, 18) * Math.PI) * phi;
      const r = 2.25;
      return {
        item,
        position: [
          r * Math.cos(theta) * Math.sin(phi),
          r * Math.sin(theta) * Math.sin(phi) * 0.65,
          r * Math.cos(phi)
        ]
      };
    });
  }, [items]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.x = state.pointer.y * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 4]} intensity={1.3} color="#82A6FF" />
      <pointLight position={[-3, -2, 3]} intensity={1.0} color="#8B5CF6" />

      {/* Central Developer Core */}
      <mesh>
        <icosahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#5B8CFF" metalness={0.88} roughness={0.2} />
      </mesh>

      {nodes.map(({ item, position }) => {
        const isSelected = item.name === selectedName;
        const color = CLUSTER_COLORS[item.category] || '#5B8CFF';
        return (
          <mesh
            key={item.name}
            position={position}
            scale={isSelected ? 1.45 : 1}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(item);
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <sphereGeometry args={[0.14, 20, 20]} />
            <meshStandardMaterial
              color={isSelected ? '#FFFFFF' : color}
              metalness={0.75}
              roughness={0.25}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function TechUniverseScene({ items, selectedName, onSelect }) {
  return (
    <div className="neo-well" style={{ width: '100%', height: '240px', position: 'relative', overflow: 'hidden', marginBottom: '1.25rem' }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.4], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <UniverseNodes items={items} selectedName={selectedName} onSelect={onSelect} />
      </Canvas>
      <div
        style={{
          position: 'absolute',
          bottom: '8px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          color: 'var(--text-dim)',
          background: 'var(--bg-surface)',
          padding: '0.18rem 0.6rem',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--border-subtle)',
          pointerEvents: 'none',
          whiteSpace: 'nowrap'
        }}
      >
        3D Tech Universe • Click any node
      </div>
    </div>
  );
}
