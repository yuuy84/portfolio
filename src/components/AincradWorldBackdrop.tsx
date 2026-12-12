import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function createCobbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#9aa8b8';
  ctx.fillRect(0, 0, 512, 512);

  const rows = 16;
  const cols = 10;
  const rowH = 512 / rows;
  const colW = 512 / cols;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const shade = 168 + ((r * 31 + c * 17) % 34);
      ctx.fillStyle = `rgb(${shade - 6}, ${shade + 2}, ${shade + 8})`;
      ctx.fillRect(c * colW + offset + 2, r * rowH + 2, colW - 4, rowH - 4);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 12);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function PlazaScene() {
  const { camera } = useThree();
  const pointerRef = useRef({ x: 0, y: 0 });
  const lookVec = useMemo(() => new THREE.Vector3(), []);
  const cobbleTex = useMemo(() => createCobbleTexture(), []);

  useEffect(() => {
    return () => {
      cobbleTex.dispose();
    };
  }, [cobbleTex]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const targetX = pointerRef.current.x * 0.85 + Math.sin(t * 0.25) * 0.25;
    const targetY = 2.15 - pointerRef.current.y * 0.35 + Math.cos(t * 0.3) * 0.08;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
    lookVec.set(pointerRef.current.x * 1.4, 2.0 - pointerRef.current.y * 0.4, -18);
    camera.lookAt(lookVec);
  });

  const pillarZ = [-4, -9, -14, -19, -24];

  return (
    <>
      {/* Bright Aincrad Sky */}
      <color attach="background" args={['#93c5fd']} />
      <fog attach="fog" args={['#bae6fd', 14, 52]} />

      <ambientLight intensity={1.15} color="#f8fafc" />
      <directionalLight position={[12, 22, 10]} intensity={1.65} color="#fffbeb" />
      <hemisphereLight args={['#bae6fd', '#64748b', 0.7]} />

      {/* Drifting virtual world motes */}
      <Sparkles
        count={75}
        scale={[22, 9, 32]}
        position={[0, 4, -12]}
        size={2.6}
        speed={0.3}
        color="#e0f2fe"
      />

      {/* Cobblestone Town of Beginnings Plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -14]}>
        <planeGeometry args={[48, 64]} />
        <meshStandardMaterial map={cobbleTex} roughness={0.85} metalness={0.08} />
      </mesh>

      {/* Symmetrical Stone Colonnade Pillars (matching final shot of reference video) */}
      {pillarZ.map((z) => (
        <group key={z}>
          {[-6.5, 6.5].map((x) => (
            <group key={`${z}-${x}`} position={[x, 0, z]}>
              {/* Base pedestal */}
              <mesh position={[0, 0.45, 0]}>
                <boxGeometry args={[1.45, 0.9, 1.45]} />
                <meshStandardMaterial color="#94a3b8" roughness={0.8} />
              </mesh>
              {/* Column shaft */}
              <mesh position={[0, 3.3, 0]}>
                <cylinderGeometry args={[0.48, 0.56, 4.9, 14]} />
                <meshStandardMaterial color="#cbd5e1" roughness={0.72} />
              </mesh>
              {/* Capital */}
              <mesh position={[0, 5.9, 0]}>
                <boxGeometry args={[1.35, 0.45, 1.35]} />
                <meshStandardMaterial color="#94a3b8" roughness={0.78} />
              </mesh>
              {/* Courtyard greenery along outer colonnade */}
              <mesh position={[x < 0 ? -1.4 : 1.4, 2.2, 0]}>
                <sphereGeometry args={[1.25, 10, 10]} />
                <meshStandardMaterial color="#2f6f44" roughness={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Distant Aincrad Gate Archway & Central Plaza Planter */}
      <group position={[0, 0, -25]}>
        <mesh position={[-3.4, 3.6, 0]}>
          <boxGeometry args={[1.4, 7.2, 1.4]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.75} />
        </mesh>
        <mesh position={[3.4, 3.6, 0]}>
          <boxGeometry args={[1.4, 7.2, 1.4]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.75} />
        </mesh>
        <mesh position={[0, 7.4, 0]}>
          <boxGeometry args={[8.4, 1.4, 1.5]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.75} />
        </mesh>
      </group>

      {/* Central Courtyard Tree / Teleport Crystal Marker */}
      <group position={[0, 0, -17]}>
        <mesh position={[0, 0.35, 0]}>
          <boxGeometry args={[2.2, 0.7, 2.2]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.45, 0]}>
          <dodecahedronGeometry args={[0.95, 1]} />
          <meshStandardMaterial color="#2e7d32" roughness={0.85} />
        </mesh>
      </group>

      {/* Floating Upper Aincrad Floor Ring in the Sky */}
      <group position={[0, 14, -36]} rotation={[0.12, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[11, 4, 3.2, 24]} />
          <meshStandardMaterial color="#cbd5e1" transparent opacity={0.42} roughness={0.6} />
        </mesh>
        <mesh position={[0, 2.1, 0]}>
          <torusGeometry args={[11.2, 0.25, 12, 48]} />
          <meshBasicMaterial color="#e0f2fe" transparent opacity={0.65} />
        </mesh>
      </group>
    </>
  );
}

export function AincradWorldBackdrop() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 2.15, 3], fov: 54, near: 0.1, far: 90 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <PlazaScene />
      </Canvas>
      {/* Soft top-bottom atmosphere glaze for effortless UI legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sky-200/15 via-transparent to-slate-900/20" />
    </div>
  );
}
