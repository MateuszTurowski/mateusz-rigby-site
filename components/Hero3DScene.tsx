"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface SceneContentProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  inView: boolean;
}

function IsometricCommerceScene({ pointerRef, inView }: SceneContentProps) {
  const rootRef = useRef<THREE.Group>(null);
  const lensRef = useRef<THREE.Group>(null);
  const curveGroupRef = useRef<THREE.Group>(null);
  const { invalidate } = useThree();

  const shelfEdgeGeo = useMemo(() => {
    const box = new THREE.BoxGeometry(2.8, 0.14, 1.8);
    return new THREE.EdgesGeometry(box);
  }, []);

  const curveGeometry = useMemo(() => {
    const points = [
      new THREE.Vector3(-1.1, -0.25, 0.25),
      new THREE.Vector3(-0.45, -0.05, 0.2),
      new THREE.Vector3(0.25, 0.28, 0.12),
      new THREE.Vector3(1.05, 0.72, 0.05),
    ];
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 24, 0.045, 8, false);
  }, []);

  useEffect(() => {
    if (!inView) return;
    // Cap animation loop to ~30fps only while visible
    const id = window.setInterval(() => {
      invalidate();
    }, 33);
    return () => window.clearInterval(id);
  }, [inView, invalidate]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        -0.55 + px * 0.28,
        0.08
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        0.48 + py * 0.16,
        0.08
      );
    }

    if (lensRef.current) {
      lensRef.current.position.x = Math.cos(t * 0.9) * 0.95 + px * 0.25;
      lensRef.current.position.z = Math.sin(t * 0.9) * 0.65;
      lensRef.current.position.y = 0.92 + Math.sin(t * 1.6) * 0.08;
      lensRef.current.rotation.y = -t * 0.6;
    }

    if (curveGroupRef.current) {
      curveGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        curveGroupRef.current.rotation.z,
        px * 0.18,
        0.08
      );
      curveGroupRef.current.scale.y = THREE.MathUtils.lerp(
        curveGroupRef.current.scale.y,
        1 + Math.abs(py) * 0.25,
        0.08
      );
    }
  });

  return (
    <group ref={rootRef} rotation={[0.48, -0.55, 0]} position={[0, -0.1, 0]}>
      {/* Three isometric shelves */}
      {[0.65, 0, -0.65].map((yPos, idx) => (
        <group key={yPos} position={[0, yPos, 0]}>
          <mesh>
            <boxGeometry args={[2.8, 0.14, 1.8]} />
            <meshBasicMaterial color={idx === 1 ? "#161616" : "#111111"} />
          </mesh>
          <lineSegments geometry={shelfEdgeGeo}>
            <lineBasicMaterial color={idx === 0 ? "#ffd64c" : "#f9a007"} />
          </lineSegments>
        </group>
      ))}

      {/* Abstract product blocks on top shelf */}
      <mesh position={[-0.75, 0.94, -0.2]}>
        <boxGeometry args={[0.42, 0.42, 0.42]} />
        <meshLambertMaterial color="#ffd64c" />
      </mesh>
      <mesh position={[0.05, 0.9, 0.25]}>
        <boxGeometry args={[0.38, 0.34, 0.38]} />
        <meshLambertMaterial color="#09b062" />
      </mesh>
      <mesh position={[0.85, 0.98, -0.25]}>
        <boxGeometry args={[0.36, 0.48, 0.36]} />
        <meshLambertMaterial color="#3bed8f" />
      </mesh>

      {/* Product blocks on middle shelf */}
      <mesh position={[-0.65, 0.28, 0.3]}>
        <boxGeometry args={[0.34, 0.38, 0.34]} />
        <meshLambertMaterial color="#f9a007" />
      </mesh>
      <mesh position={[0.7, 0.26, 0.35]}>
        <boxGeometry args={[0.36, 0.32, 0.36]} />
        <meshLambertMaterial color="#0a8b48" />
      </mesh>

      {/* Bending growth chart curve */}
      <group ref={curveGroupRef} position={[0, -0.35, 0.55]}>
        <mesh geometry={curveGeometry}>
          <meshBasicMaterial color="#3bed8f" />
        </mesh>
        <mesh position={[1.05, 0.72, 0.05]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshBasicMaterial color="#ffd64c" />
        </mesh>
      </group>

      {/* Orbiting magnifying glass */}
      <group ref={lensRef} position={[0.8, 0.95, 0.3]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.36, 0.045, 10, 28]} />
          <meshBasicMaterial color="#ffd64c" />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.34, 24]} />
          <meshBasicMaterial
            color="#ffd64c"
            transparent
            opacity={0.14}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0.36, 0, 0.36]} rotation={[0, Math.PI / 4, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 0.45, 10]} />
          <meshBasicMaterial color="#ffd64c" />
        </mesh>
      </group>
    </group>
  );
}

export default function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      }}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      className="relative w-full h-[300px] sm:h-[340px] border border-[#1b1b1b] bg-[#0d0d0d]"
      aria-label="Interaktywna scena 3D sklepu internetowego reagująca na ruch kursora"
    >
      <div className="absolute top-3 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/60">
          SCENA 3D · PORUSZ KURSOREM
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#ffd64c]">
          R3F · 30 FPS
        </span>
      </div>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        shadows={false}
        camera={{ position: [0, 0.3, 5.2], fov: 38 }}
        gl={{ antialias: true, powerPreference: "low-power", alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} />
        <IsometricCommerceScene pointerRef={pointerRef} inView={inView} />
      </Canvas>
    </div>
  );
}
