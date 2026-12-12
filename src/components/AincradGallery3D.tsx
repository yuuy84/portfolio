import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { type ProjectItem } from '../data/portfolioData';
import { saoAudio } from '../audio/saoAudio';

interface AincradGallery3DProps {
  projects: ProjectItem[];
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem) => void;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  jumpTarget: { index: number; nonce: number } | null;
}

const MONOLITH_Z_STEP = 9.5;
const Z_ENTRANCE = 4.6;

function getMonolithTransform(index: number) {
  const isLeft = index % 2 === 0;
  const x = isLeft ? -2.35 : 2.35;
  const y = 1.65;
  const z = -index * MONOLITH_Z_STEP;
  const rotY = isLeft ? 0.24 : -0.24;
  return { x, y, z, rotY };
}

function createMonolithTexture(project: ProjectItem): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 1024, 640);
  grad.addColorStop(0, '#091124');
  grad.addColorStop(0.55, '#0c162d');
  grad.addColorStop(1, '#070c1a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle scanlines
  ctx.fillStyle = 'rgba(56, 189, 248, 0.035)';
  for (let y = 0; y < 640; y += 6) {
    ctx.fillRect(0, y, 1024, 2);
  }

  // Outer frame border
  ctx.strokeStyle = project.accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 988, 604);

  // Corner SAO brackets
  ctx.fillStyle = project.accent;
  ctx.fillRect(18, 18, 56, 6);
  ctx.fillRect(18, 18, 6, 56);
  ctx.fillRect(950, 616, 56, 6);
  ctx.fillRect(1000, 566, 6, 56);

  // Top Header Bar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(36, 36, 952, 58);

  ctx.font = 'bold 22px "JetBrains Mono", monospace';
  ctx.fillStyle = project.accent;
  ctx.fillText(`${project.floor}  //  ${project.category.toUpperCase()}`, 56, 72);

  // Status badge on top right
  const statusColor =
    project.status === 'IN DEVELOPMENT'
      ? '#f59e0b'
      : project.status === 'ACTIVE'
        ? '#34d399'
        : '#38bdf8';
  ctx.strokeStyle = statusColor;
  ctx.lineWidth = 2;
  ctx.strokeRect(750, 47, 218, 36);
  ctx.fillStyle = statusColor;
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(project.status, 859, 71);
  ctx.textAlign = 'left';

  // Project Title
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 42px "Orbitron", "Rajdhani", sans-serif';
  const titleWords = project.title.split(' ');
  let line1 = '';
  let line2 = '';
  for (const w of titleWords) {
    if ((line1 + ' ' + w).trim().length <= 26) {
      line1 = (line1 + ' ' + w).trim();
    } else {
      line2 = (line2 + ' ' + w).trim();
    }
  }
  ctx.fillText(line1, 56, 158);
  if (line2) {
    ctx.fillText(line2, 56, 208);
  }

  // Subtitle
  const subY = line2 ? 250 : 208;
  ctx.fillStyle = '#94a3b8';
  ctx.font = '24px "Rajdhani", sans-serif';
  ctx.fillText(project.subtitle, 56, subY);

  // Terminal Code Preview Box
  const codeBoxY = subY + 28;
  ctx.fillStyle = 'rgba(4, 8, 18, 0.88)';
  ctx.fillRect(56, codeBoxY, 912, 182);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(56, codeBoxY, 912, 182);

  ctx.font = '19px "JetBrains Mono", monospace';
  project.codePreview.slice(0, 5).forEach((codeLine, idx) => {
    ctx.fillStyle = idx === 0 ? project.accent : '#cbd5e1';
    ctx.fillText(codeLine, 78, codeBoxY + 38 + idx * 30);
  });

  // Tags row
  let tagX = 56;
  const tagY = 515;
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  for (const tag of project.tags.slice(0, 5)) {
    const w = ctx.measureText(tag).width + 26;
    if (tagX + w > 968) break;
    ctx.fillStyle = 'rgba(34, 211, 238, 0.12)';
    ctx.fillRect(tagX, tagY, w, 36);
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
    ctx.strokeRect(tagX, tagY, w, 36);
    ctx.fillStyle = '#bae6fd';
    ctx.fillText(tag, tagX + 13, tagY + 24);
    tagX += w + 12;
  }

  // Footer CTA
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 19px "JetBrains Mono", monospace';
  ctx.fillText('[ CLICK MONOLITH TO INSPECT QUEST DETAILS >> ]', 56, 594);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

interface MonolithProps {
  project: ProjectItem;
  index: number;
  isSelected: boolean;
  isNearest: boolean;
  onSelect: (project: ProjectItem) => void;
}

function ProjectMonolith({ project, index, isSelected, isNearest, onSelect }: MonolithProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const { x, y, z, rotY } = useMemo(() => getMonolithTransform(index), [index]);

  const texture = useMemo(() => createMonolithTexture(project), [project]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const bob = isSelected ? 0 : Math.sin(t * 1.3 + index * 1.4) * 0.06;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, y + bob, 0.1);
    const targetScale = hovered || isSelected ? 1.04 : 1;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.12)
    );
  });

  const accentColor = project.accent;

  return (
    <group
      ref={groupRef}
      position={[x, y, z]}
      rotation={[0, rotY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (!hovered) {
          setHovered(true);
          saoAudio.playHover();
        }
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        saoAudio.playPanelOpen();
        onSelect(project);
      }}
    >
      {/* Pedestal base */}
      <mesh position={[0, -1.58, 0]}>
        <boxGeometry args={[3.9, 0.14, 0.7]} />
        <meshStandardMaterial color="#0d1528" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, -1.5, 0]}>
        <boxGeometry args={[3.7, 0.04, 0.55]} />
        <meshBasicMaterial color={hovered || isNearest ? accentColor : '#1e3a5f'} />
      </mesh>

      {/* Monolith backing slab */}
      <mesh position={[0, 0, -0.06]}>
        <boxGeometry args={[4.15, 2.65, 0.1]} />
        <meshStandardMaterial color="#091020" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Glowing perimeter frame */}
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[4.22, 2.72, 0.04]} />
        <meshBasicMaterial
          color={hovered || isSelected ? '#fbbf24' : accentColor}
          transparent
          opacity={hovered || isSelected ? 0.85 : isNearest ? 0.55 : 0.25}
        />
      </mesh>

      {/* CanvasTexture Screen Face */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[4.0, 2.5]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

interface HallSceneProps {
  projects: ProjectItem[];
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem) => void;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  jumpTarget: { index: number; nonce: number } | null;
}

function HallScene({
  projects,
  selectedProject,
  onSelectProject,
  activeIndex,
  onActiveIndexChange,
  jumpTarget,
}: HallSceneProps) {
  const { camera, gl } = useThree();
  const zMin = -((projects.length - 1) * MONOLITH_Z_STEP) + 3.2;
  const targetZRef = useRef<number>(Z_ENTRANCE);
  const currentZRef = useRef<number>(Z_ENTRANCE);
  const lookOffsetRef = useRef<{ yaw: number; pitch: number }>({ yaw: 0, pitch: 0 });
  const dragStateRef = useRef<{ active: boolean; lastX: number; lastY: number; moved: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
    moved: 0,
  });
  const keysRef = useRef<{ forward: boolean; backward: boolean }>({
    forward: false,
    backward: false,
  });
  const lastReportedIdxRef = useRef<number>(activeIndex);

  // Jump to monolith when floor pill is clicked
  useEffect(() => {
    if (!jumpTarget) return;
    const tf = getMonolithTransform(jumpTarget.index);
    targetZRef.current = THREE.MathUtils.clamp(tf.z + 4.4, zMin, Z_ENTRANCE);
  }, [jumpTarget, zMin]);

  // Wheel + pointer drag + keyboard listeners
  useEffect(() => {
    const dom = gl.domElement;

    const onWheel = (e: WheelEvent) => {
      if (selectedProject) return;
      e.preventDefault();
      targetZRef.current = THREE.MathUtils.clamp(
        targetZRef.current - e.deltaY * 0.0085,
        zMin,
        Z_ENTRANCE
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (selectedProject) return;
      dragStateRef.current = { active: true, lastX: e.clientX, lastY: e.clientY, moved: 0 };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragStateRef.current.active || selectedProject) return;
      const dx = e.clientX - dragStateRef.current.lastX;
      const dy = e.clientY - dragStateRef.current.lastY;
      dragStateRef.current.lastX = e.clientX;
      dragStateRef.current.lastY = e.clientY;
      dragStateRef.current.moved += Math.abs(dx) + Math.abs(dy);

      lookOffsetRef.current.yaw = THREE.MathUtils.clamp(
        lookOffsetRef.current.yaw - dx * 0.0028,
        -0.55,
        0.55
      );
      lookOffsetRef.current.pitch = THREE.MathUtils.clamp(
        lookOffsetRef.current.pitch - dy * 0.0018,
        -0.25,
        0.25
      );
    };

    const onPointerUp = () => {
      dragStateRef.current.active = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) return;
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
        keysRef.current.forward = true;
      } else if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') {
        keysRef.current.backward = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
        keysRef.current.forward = false;
      } else if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') {
        keysRef.current.backward = false;
      }
    };

    dom.addEventListener('wheel', onWheel, { passive: false });
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    return () => {
      dom.removeEventListener('wheel', onWheel);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [gl, selectedProject, zMin]);

  const lookTargetVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (!selectedProject) {
      const walkSpeed = 7.5;
      if (keysRef.current.forward) {
        targetZRef.current = THREE.MathUtils.clamp(
          targetZRef.current - walkSpeed * dt,
          zMin,
          Z_ENTRANCE
        );
      }
      if (keysRef.current.backward) {
        targetZRef.current = THREE.MathUtils.clamp(
          targetZRef.current + walkSpeed * dt,
          zMin,
          Z_ENTRANCE
        );
      }

      if (!dragStateRef.current.active) {
        lookOffsetRef.current.yaw = THREE.MathUtils.lerp(lookOffsetRef.current.yaw, 0, 0.04);
        lookOffsetRef.current.pitch = THREE.MathUtils.lerp(lookOffsetRef.current.pitch, 0, 0.04);
      }

      currentZRef.current = THREE.MathUtils.lerp(currentZRef.current, targetZRef.current, 0.09);

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.08);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.75, 0.08);
      camera.position.z = currentZRef.current;

      lookTargetVec.set(
        Math.sin(lookOffsetRef.current.yaw) * 8,
        1.65 + lookOffsetRef.current.pitch * 5,
        currentZRef.current - 8
      );
      camera.lookAt(lookTargetVec);
    } else {
      const idx = projects.findIndex((p) => p.id === selectedProject.id);
      if (idx !== -1) {
        const tf = getMonolithTransform(idx);
        const normalX = Math.sin(tf.rotY);
        const normalZ = Math.cos(tf.rotY);
        const focusDist = 3.7;
        const desiredCamX = tf.x + normalX * focusDist;
        const desiredCamZ = tf.z + normalZ * focusDist;

        camera.position.x = THREE.MathUtils.lerp(camera.position.x, desiredCamX, 0.09);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, tf.y, 0.09);
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, desiredCamZ, 0.09);
        lookTargetVec.set(tf.x, tf.y, tf.z);
        camera.lookAt(lookTargetVec);
      }
    }

    // Track nearest monolith
    let nearestIdx = 0;
    let bestDist = Infinity;
    projects.forEach((_, idx) => {
      const tf = getMonolithTransform(idx);
      const d = Math.abs(currentZRef.current - 3.6 - tf.z);
      if (d < bestDist) {
        bestDist = d;
        nearestIdx = idx;
      }
    });

    if (nearestIdx !== lastReportedIdxRef.current) {
      lastReportedIdxRef.current = nearestIdx;
      onActiveIndexChange(nearestIdx);
    }
  });

  const pillars = useMemo(() => {
    const arr: number[] = [];
    for (let z = 6; z >= -36; z -= 7) {
      arr.push(z);
    }
    return arr;
  }, []);

  return (
    <>
      <color attach="background" args={['#060913']} />
      <fog attach="fog" args={['#060913', 9, 36]} />

      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 10, 8]} intensity={1.1} color="#38bdf8" />
      <pointLight position={[0, 4, -12]} intensity={1.8} color="#22d3ee" distance={28} />

      {/* Ambient Aincrad Data Motes */}
      <Sparkles count={90} scale={[14, 7, 44]} position={[0, 2.5, -14]} size={2.2} speed={0.35} color="#38bdf8" />

      {/* Floor Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -14]}>
        <planeGeometry args={[28, 56]} />
        <meshStandardMaterial color="#070b18" metalness={0.65} roughness={0.4} />
      </mesh>

      {/* Floor Grid & Glowing Walkway Rails */}
      <gridHelper args={[56, 56, '#1e3a5f', '#0f1d36']} position={[0, 0.01, -14]} />
      <mesh position={[-1.15, 0.02, -14]}>
        <boxGeometry args={[0.04, 0.02, 52]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
      </mesh>
      <mesh position={[1.15, 0.02, -14]}>
        <boxGeometry args={[0.04, 0.02, 52]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.45} />
      </mesh>

      {/* Architectural Aincrad Corridor Pillars */}
      {pillars.map((pz) => (
        <group key={pz}>
          {[-5.6, 5.6].map((px) => (
            <group key={`${pz}-${px}`} position={[px, 3.2, pz]}>
              <mesh>
                <boxGeometry args={[0.45, 6.4, 0.45]} />
                <meshStandardMaterial color="#0b1326" metalness={0.7} roughness={0.3} />
              </mesh>
              <mesh position={[0, -2.5, 0]}>
                <boxGeometry args={[0.52, 0.12, 0.52]} />
                <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Project Monoliths */}
      {projects.map((project, idx) => (
        <ProjectMonolith
          key={project.id}
          project={project}
          index={idx}
          isSelected={selectedProject?.id === project.id}
          isNearest={activeIndex === idx}
          onSelect={(proj) => {
            if (dragStateRef.current.moved < 8) {
              onSelectProject(proj);
            }
          }}
        />
      ))}
    </>
  );
}

export function AincradGallery3D(props: AincradGallery3DProps) {
  return (
    <div className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 1.75, Z_ENTRANCE], fov: 56, near: 0.1, far: 75 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <HallScene {...props} />
      </Canvas>
    </div>
  );
}
