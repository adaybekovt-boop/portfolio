'use client';

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber';
import { Edges, Float } from '@react-three/drei';
import * as THREE from 'three';

type Slug = 'orbits' | 'ekeb' | 'gmg' | string;

/* Orbits — P2P mesh: central icosahedron + orbiting points + chord lines */
function OrbitsMesh() {
  const group = useRef<THREE.Group>(null!);

  const { positions, linePos } = useMemo(() => {
    const N = 22;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const r = 1.55 + Math.sin(i * 1.7) * 0.18;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a * 1.3) * 0.55;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    const lines: number[] = [];
    for (let i = 0; i < N; i++) {
      const next = (i + 5) % N;
      lines.push(
        pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2],
        pos[next * 3], pos[next * 3 + 1], pos[next * 3 + 2],
      );
    }
    return { positions: pos, linePos: new Float32Array(lines) };
  }, []);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.28;
    group.current.rotation.x = Math.sin(performance.now() * 0.0003) * 0.18;
  });

  const posAttr: ThreeElements['bufferAttribute'] = {
    attach: 'attributes-position',
    args: [positions, 3],
  };
  const lineAttr: ThreeElements['bufferAttribute'] = {
    attach: 'attributes-position',
    args: [linePos, 3],
  };

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.62, 0]} />
        <meshBasicMaterial color="#0a0a0a" transparent opacity={0} />
        <Edges threshold={5} color="#ff4500" />
      </mesh>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute {...lineAttr} />
        </bufferGeometry>
        <lineBasicMaterial color="#3a3a35" transparent opacity={0.7} />
      </lineSegments>

      <points>
        <bufferGeometry>
          <bufferAttribute {...posAttr} />
        </bufferGeometry>
        <pointsMaterial
          color="#f4f4f0"
          size={0.07}
          sizeAttenuation
          transparent
          opacity={0.95}
        />
      </points>
    </group>
  );
}

/* EKEB — torus knot, R3F showcase */
function EkebKnot() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.22;
    ref.current.rotation.y += delta * 0.32;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.55}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[0.85, 0.28, 140, 18, 2, 3]} />
        <meshBasicMaterial color="#0a0a0a" transparent opacity={0} />
        <Edges threshold={20} color="#f4f4f0" />
      </mesh>
    </Float>
  );
}

/* GMG — extruded bottle silhouette (stacked rings) */
function GmgBottle() {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.4;
  });

  const rings = [
    { y: 1.1, r: 0.22 },
    { y: 0.85, r: 0.22 },
    { y: 0.55, r: 0.55 },
    { y: 0.0, r: 0.7 },
    { y: -0.55, r: 0.72 },
    { y: -1.1, r: 0.7 },
  ];

  return (
    <Float speed={0.9} rotationIntensity={0.15} floatIntensity={0.35}>
      <group ref={ref}>
        {rings.map((r) => (
          <mesh key={r.y} position={[0, r.y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r.r, 0.012, 6, 36]} />
            <meshBasicMaterial color="#f4f4f0" />
          </mesh>
        ))}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.7, 0.65, 2.2, 24, 1, true]} />
          <meshBasicMaterial color="#0a0a0a" transparent opacity={0} />
          <Edges threshold={1} color="#3a3a35" />
        </mesh>
      </group>
    </Float>
  );
}

function Geo({ slug }: { slug: Slug }) {
  if (slug === 'orbits') return <OrbitsMesh />;
  if (slug === 'gmg') return <GmgBottle />;
  return <EkebKnot />;
}

export default function ProjectThumb3D({ slug }: { slug: string }) {
  return (
    <div className="aspect-square w-full overflow-hidden border border-[color:var(--color-rule)] bg-[color:var(--color-bg)] relative">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1f1f1f 1px, transparent 1px), linear-gradient(to bottom, #1f1f1f 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 3.6], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'low-power',
          stencil: false,
        }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.7} />
        <Suspense fallback={null}>
          <Geo slug={slug} />
        </Suspense>
      </Canvas>
    </div>
  );
}
