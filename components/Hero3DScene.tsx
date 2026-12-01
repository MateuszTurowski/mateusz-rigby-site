"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const SHELF_W = 2.6;
const SHELF_H = 0.12;
const SHELF_D = 1.6;
const HALF_SHELF_H = SHELF_H / 2; // 0.06
const EPS = 0.01; // Anti z-fighting gap above shelf surface

const TOP_SHELF_Y = 0.96;
const MID_SHELF_Y = 0.0;
const BOT_SHELF_Y = -0.96;

const TOP_SURFACE = TOP_SHELF_Y + HALF_SHELF_H; // 1.02
const MID_SURFACE = MID_SHELF_Y + HALF_SHELF_H; // 0.06
const BOT_SURFACE = BOT_SHELF_Y + HALF_SHELF_H; // -0.90

const BASE_ROT_X = 0.42;
const BASE_ROT_Y = -0.52;
const MAX_CURSOR_RAD = (8 * Math.PI) / 180; // Max 8 degrees

interface SceneContentProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  inView: boolean;
}

const CHART_BARS = [
  { x: -0.82, h: 0.16, color: "#0a8b48" },
  { x: -0.27, h: 0.28, color: "#09b062" },
  { x: 0.27, h: 0.42, color: "#11d66f" },
  { x: 0.82, h: 0.56, color: "#3bed8f" },
];

function IsometricCommerceScene({ pointerRef, inView }: SceneContentProps) {
  const rootRef = useRef<THREE.Group>(null);
  const lensRef = useRef<THREE.Group>(null);
  const chartGroupRef = useRef<THREE.Group>(null);
  const { invalidate } = useThree();

  const shelfEdgeGeo = useMemo(() => {
    const box = new THREE.BoxGeometry(SHELF_W, SHELF_H, SHELF_D);
    return new THREE.EdgesGeometry(box);
  }, []);

  // Curve positioned strictly above the 4 chart bars on the bottom shelf, below middle shelf (-0.06)
  const curveGeometry = useMemo(() => {
    const points = CHART_BARS.map(
      (b) => new THREE.Vector3(b.x, EPS + b.h + 0.08, 0.26)
    );
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 24, 0.024, 8, false);
  }, []);

  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => {
      invalidate();
    }, 33);
    return () => window.clearInterval(id);
  }, [inView, invalidate]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const px = THREE.MathUtils.clamp(pointerRef.current.x, -1, 1);
    const py = THREE.MathUtils.clamp(pointerRef.current.y, -1, 1);
    const damp = 1 - Math.exp(-5 * Math.min(delta, 0.05));

    if (rootRef.current) {
      const targetY = BASE_ROT_Y + px * MAX_CURSOR_RAD;
      const targetX = BASE_ROT_X + py * MAX_CURSOR_RAD;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY,
        damp
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetX,
        damp
      );
    }

    // Magnifying glass orbits calmly high above top shelf cubes (top cube maxY = 1.47)
    if (lensRef.current) {
      lensRef.current.position.x = Math.cos(t * 0.65) * 0.7;
      lensRef.current.position.z = Math.sin(t * 0.65) * 0.34;
      lensRef.current.position.y = 1.86 + Math.sin(t * 1.2) * 0.04;
      lensRef.current.rotation.y = -t * 0.35;
    }

    // Subtle damped chart flex anchored at bottom shelf top surface (-0.90)
    if (chartGroupRef.current) {
      const targetScaleY = 1 + Math.abs(py) * 0.08;
      chartGroupRef.current.scale.y = THREE.MathUtils.lerp(
        chartGroupRef.current.scale.y,
        targetScaleY,
        damp
      );
    }
  });

  return (
    <group ref={rootRef} rotation={[BASE_ROT_X, BASE_ROT_Y, 0]} position={[0, -0.22, 0]}>
      {/* Three separated isometric shelves */}
      {[TOP_SHELF_Y, MID_SHELF_Y, BOT_SHELF_Y].map((yPos, idx) => (
        <group key={yPos} position={[0, yPos, 0]}>
          <mesh>
            <boxGeometry args={[SHELF_W, SHELF_H, SHELF_D]} />
            <meshBasicMaterial color={idx === 1 ? "#161616" : "#111111"} />
          </mesh>
          <lineSegments geometry={shelfEdgeGeo}>
            <lineBasicMaterial color={idx === 0 ? "#ffd64c" : "#f9a007"} />
          </lineSegments>
        </group>
      ))}

      {/* Top Shelf Blocks: y = TOP_SURFACE + h/2 + EPS */}
      <mesh position={[-0.75, TOP_SURFACE + 0.19 + EPS, -0.22]}>
        <boxGeometry args={[0.38, 0.38, 0.38]} />
        <meshLambertMaterial color="#ffd64c" />
      </mesh>
      <mesh position={[0.02, TOP_SURFACE + 0.14 + EPS, 0.24]}>
        <boxGeometry args={[0.34, 0.28, 0.34]} />
        <meshLambertMaterial color="#09b062" />
      </mesh>
      <mesh position={[0.74, TOP_SURFACE + 0.22 + EPS, -0.2]}>
        <boxGeometry args={[0.34, 0.44, 0.34]} />
        <meshLambertMaterial color="#3bed8f" />
      </mesh>

      {/* Middle Shelf Blocks: y = MID_SURFACE + h/2 + EPS */}
      <mesh position={[-0.68, MID_SURFACE + 0.16 + EPS, 0.28]}>
        <boxGeometry args={[0.34, 0.32, 0.34]} />
        <meshLambertMaterial color="#f9a007" />
      </mesh>
      <mesh position={[0.06, MID_SURFACE + 0.12 + EPS, -0.22]}>
        <boxGeometry args={[0.36, 0.24, 0.36]} />
        <meshLambertMaterial color="#0e6d3c" />
      </mesh>
      <mesh position={[0.74, MID_SURFACE + 0.2 + EPS, 0.26]}>
        <boxGeometry args={[0.32, 0.4, 0.32]} />
        <meshLambertMaterial color="#09b062" />
      </mesh>

      {/* Bottom Shelf Chart: anchored at BOT_SURFACE (-0.90), strictly below MID_SHELF bottom (-0.06) */}
      <group ref={chartGroupRef} position={[0, BOT_SURFACE, 0]}>
        {CHART_BARS.map((bar) => (
          <mesh
            key={bar.x}
            position={[bar.x, bar.h / 2 + EPS, 0.26]}
          >
            <boxGeometry args={[0.24, bar.h, 0.24]} />
            <meshLambertMaterial color={bar.color} />
          </mesh>
        ))}
        <mesh geometry={curveGeometry}>
          <meshBasicMaterial color="#3bed8f" />
        </mesh>
        <mesh position={[0.82, EPS + 0.56 + 0.08, 0.26]}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshBasicMaterial color="#ffd64c" />
        </mesh>
      </group>

      {/* Magnifying Glass hovering cleanly above Top Shelf */}
      <group ref={lensRef} position={[0.7, 1.86, 0]} rotation={[0.16, 0, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.28, 0.036, 10, 28]} />
          <meshBasicMaterial color="#ffd64c" />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.26, 24]} />
          <meshBasicMaterial
            color="#ffd64c"
            transparent
            opacity={0.14}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0.3, 0, 0.3]} rotation={[0, Math.PI / 4, Math.PI / 2]}>
          <cylinderGeometry args={[0.032, 0.032, 0.34, 10]} />
          <meshBasicMaterial color="#ffd64c" />
        </mesh>
      </group>
    </group>
  );
}

function getInitialCameraPosition(): [number, number, number] {
  if (typeof window === "undefined") return [0, 0.35, 7.1];
  const cam = new URLSearchParams(window.location.search).get("cam");
  if (cam === "side") return [5.4, 0.5, 4.8];
  if (cam === "low") return [-3.6, -0.35, 6.2];
  return [0, 0.35, 7.1];
}

export default function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [cameraPos] = useState<[number, number, number]>(getInitialCameraPosition);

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
        if (!hasInteracted) setHasInteracted(true);
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      }}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      className="relative w-full h-[340px] sm:h-[390px] border border-[#1b1b1b] bg-[#0d0d0d]"
      aria-label="Interaktywna scena 3D sklepu internetowego reagująca na ruch kursora"
    >
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        shadows={false}
        camera={{ position: cameraPos, fov: 35 }}
        gl={{ antialias: true, powerPreference: "low-power", alpha: true }}
      >
        <ambientLight intensity={1.25} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} />
        <IsometricCommerceScene pointerRef={pointerRef} inView={inView} />
      </Canvas>

      {!hasInteracted && (
        <span className="pointer-events-none absolute bottom-3 right-4 text-[11px] text-white/45 transition-opacity duration-300">
          Porusz kursorem
        </span>
      )}
    </div>
  );
}
