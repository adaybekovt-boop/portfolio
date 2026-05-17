'use client';

import { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber';
import {
  Float,
  PerformanceMonitor,
  Edges,
  Environment,
  AdaptiveDpr,
} from '@react-three/drei';
import * as THREE from 'three';
import { filmProgress, sceneProgress, hit } from '@/lib/scene-helpers';

type Tier = 'high' | 'mid' | 'low';

function Knot({ tier }: { tier: Tier }) {
  const ref = useRef<THREE.Mesh>(null!);
  const matRef = useRef<THREE.MeshStandardMaterial>(null!);

  const segs = tier === 'high' ? [220, 24] : tier === 'mid' ? [140, 18] : [80, 12];

  useFrame((state, delta) => {
    if (!ref.current) return;
    const p = filmProgress.get();

    const intro = sceneProgress(p, 0, 0.45);
    const climax = sceneProgress(p, 0.45, 0.7);
    const outro = sceneProgress(p, 0.7, 1);

    const pointer = state.pointer;

    ref.current.rotation.x +=
      delta * (0.18 + climax * 0.45) + pointer.y * 0.0015;
    ref.current.rotation.y +=
      delta * (0.22 + climax * 0.55) + pointer.x * 0.002;

    const bass = hit(p, 0.61, 0.04);
    const targetScale = (1 - intro * 0.18 + climax * 0.34) * (1 + bass * 0.05);
    ref.current.scale.setScalar(targetScale);

    ref.current.position.x = -climax * 1.6;
    ref.current.position.z = -intro * 0.6 + climax * 1.8;

    if (matRef.current) {
      matRef.current.opacity = 1 - outro * 0.55;
    }
  });

  return (
    <Float speed={1.05} rotationIntensity={0.3} floatIntensity={0.7}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1.05, 0.32, segs[0], segs[1], 2, 3]} />
        {tier === 'low' ? (
          <meshBasicMaterial
            ref={matRef as unknown as React.Ref<THREE.MeshBasicMaterial>}
            color="#141414"
            transparent
          />
        ) : (
          <meshStandardMaterial
            ref={matRef}
            color="#0a0a0a"
            metalness={0.55}
            roughness={0.32}
            envMapIntensity={tier === 'high' ? 0.7 : 0.4}
            transparent
          />
        )}
        <Edges threshold={20} color="#f4f4f0" />
      </mesh>
    </Float>
  );
}

function Ico() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const p = filmProgress.get();
    const climax = sceneProgress(p, 0.45, 0.85);

    ref.current.rotation.x -= delta * 0.12;
    ref.current.rotation.y -= delta * 0.1;
    ref.current.position.x = 2.6 + climax * 0.6;
    ref.current.position.y = 1.2 - climax * 0.5;
    ref.current.scale.setScalar(0.55 + climax * 0.35);
  });

  return (
    <Float speed={0.7} rotationIntensity={0.3} floatIntensity={0.45}>
      <mesh ref={ref} position={[2.6, 1.2, -1.2]} scale={0.55}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#0a0a0a" transparent opacity={0} />
        <Edges threshold={5} color="#ff4500" />
      </mesh>
    </Float>
  );
}

function ParticleField({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.5 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.55;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const p = filmProgress.get();
    const intro = sceneProgress(p, 0.1, 0.6);
    ref.current.rotation.y += delta * 0.025;
    (ref.current.material as THREE.PointsMaterial).opacity = 0.15 + intro * 0.55;
  });

  const attr: ThreeElements['bufferAttribute'] = {
    attach: 'attributes-position',
    args: [positions, 3],
  };

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute {...attr} />
      </bufferGeometry>
      <pointsMaterial
        color="#f4f4f0"
        size={0.018}
        transparent
        opacity={0.15}
        sizeAttenuation
      />
    </points>
  );
}

function CoordinateAxes() {
  const positions = new Float32Array([
    -3.5, 0, 0, 3.5, 0, 0,
    0, -3, 0, 0, 3, 0,
    0, 0, -3, 0, 0, 3,
  ]);

  const attr: ThreeElements['bufferAttribute'] = {
    attach: 'attributes-position',
    args: [positions, 3],
  };

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute {...attr} />
      </bufferGeometry>
      <lineBasicMaterial color="#1f1f1f" />
    </lineSegments>
  );
}

function CameraDolly() {
  useFrame((state) => {
    const p = filmProgress.get();
    const outro = sceneProgress(p, 0.55, 1);
    state.camera.position.z = 4.6 - outro * 1.4;
    state.camera.position.y = outro * 0.4;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function detectTier(): Tier {
  if (typeof window === 'undefined') return 'mid';
  const m = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  // Cap mobile at 'low' — we'll let PerformanceMonitor escalate to 'mid' if FPS holds.
  return m ? 'low' : 'high';
}

export default function HeroScene() {
  const [tier, setTier] = useState<Tier>(detectTier);

  const dpr: [number, number] =
    tier === 'high' ? [1, 2] : tier === 'mid' ? [1, 1.5] : [1, 1.25];

  const particleCount = tier === 'high' ? 320 : tier === 'mid' ? 140 : 60;

  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 4.6], fov: 42 }}
        gl={{
          antialias: tier !== 'low',
          alpha: true,
          powerPreference: tier === 'low' ? 'low-power' : 'high-performance',
          stencil: false,
          depth: true,
        }}
        style={{ background: 'transparent' }}
        frameloop="always"
      >
        <PerformanceMonitor
          onDecline={() => setTier((t) => (t === 'high' ? 'mid' : 'low'))}
          onIncline={() => setTier((t) => (t === 'low' ? 'mid' : 'high'))}
        />
        <AdaptiveDpr pixelated />
        <CameraDolly />

        <ambientLight intensity={tier === 'low' ? 0.55 : 0.42} />
        <directionalLight position={[5, 5, 5]} intensity={1.15} />
        {tier !== 'low' ? (
          <directionalLight
            position={[-4, -2, -3]}
            intensity={0.35}
            color="#ff4500"
          />
        ) : null}

        <Suspense fallback={null}>
          {/* HDRI Environment is the priciest asset — skip it on low tier */}
          {tier !== 'low' ? <Environment preset="city" /> : null}
          <CoordinateAxes />
          <ParticleField count={particleCount} />
          <Knot tier={tier} />
          {tier === 'high' ? <Ico /> : null}
        </Suspense>
      </Canvas>
    </div>
  );
}
