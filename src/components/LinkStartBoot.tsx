import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, BatteryCharging } from 'lucide-react';
import { playerProfile } from '../data/portfolioData';
import { saoAudio } from '../audio/saoAudio';

interface LinkStartBootProps {
  onComplete: () => void;
}

type BootStage =
  | 'visor'
  | 'streaks'
  | 'rings'
  | 'login'
  | 'welcome'
  | 'warp'
  | 'shatter';

interface Streak {
  angle: number;
  dist: number;
  speed: number;
  width: number;
  length: number;
  color: string;
}

const STREAK_COLORS = ['#06b6d4', '#d946ef', '#84cc16', '#eab308', '#dc2626', '#1e293b'];

export function LinkStartBoot({ onComplete }: LinkStartBootProps) {
  const [stage, setStage] = useState<BootStage>('visor');
  const [soundOn, setSoundOn] = useState<boolean>(saoAudio.isEnabled());
  const [ringCalibrated, setRingCalibrated] = useState<boolean>(false);
  const [loginStep, setLoginStep] = useState<1 | 2 | 3>(1);
  const [accountName, setAccountName] = useState<string>(playerProfile.shortName);
  const [noWarning, setNoWarning] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerParallaxRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const startDive = useCallback(() => {
    if (!saoAudio.isEnabled()) {
      saoAudio.unlockAndEnable(true);
      setSoundOn(true);
    }
    saoAudio.playLinkStart();
    setStage('streaks');
  }, []);

  const handleRingTouch = useCallback(() => {
    if (ringCalibrated) return;
    saoAudio.playConfirm();
    setRingCalibrated(true);
  }, [ringCalibrated]);

  const handleConfirmCharacter = useCallback((isYes: boolean) => {
    if (!isYes) {
      saoAudio.playHover();
      setNoWarning(true);
      window.setTimeout(() => {
        saoAudio.playConfirm();
        setStage('welcome');
      }, 900);
      return;
    }
    saoAudio.playConfirm();
    setStage('welcome');
  }, []);

  // Timed transitions ONLY for non-interactive motion sequences (slower pacing)
  useEffect(() => {
    if (stage === 'streaks') {
      const t = window.setTimeout(() => {
        saoAudio.playPanelOpen();
        setStage('rings');
      }, 2100);
      return () => window.clearTimeout(t);
    }

    if (stage === 'rings' && ringCalibrated) {
      const t = window.setTimeout(() => {
        saoAudio.playPanelOpen();
        setLoginStep(1);
        setStage('login');
      }, 1350);
      return () => window.clearTimeout(t);
    }

    if (stage === 'welcome') {
      saoAudio.playPanelOpen();
      const t = window.setTimeout(() => {
        saoAudio.playLinkStart();
        setStage('warp');
      }, 1700);
      return () => window.clearTimeout(t);
    }

    if (stage === 'warp') {
      const t = window.setTimeout(() => {
        setStage('shatter');
      }, 1450);
      return () => window.clearTimeout(t);
    }

    if (stage === 'shatter') {
      const t = window.setTimeout(() => {
        onComplete();
      }, 1300);
      return () => window.clearTimeout(t);
    }

    return undefined;
  }, [stage, ringCalibrated, onComplete]);

  // Keyboard shortcuts: ESC skips anytime; Enter/Space advances interactive stages
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onComplete();
        return;
      }

      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' && e.key === ' ') return;

        e.preventDefault();
        if (stage === 'visor') {
          startDive();
        } else if (stage === 'rings') {
          handleRingTouch();
        } else if (stage === 'login') {
          if (loginStep === 1) {
            saoAudio.playConfirm();
            setLoginStep(2);
          } else if (loginStep === 2) {
            saoAudio.playConfirm();
            setLoginStep(3);
          } else if (loginStep === 3) {
            handleConfirmCharacter(true);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, loginStep, onComplete, startDive, handleRingTouch, handleConfirmCharacter]);

  // Subtle pointer parallax for streaks, rings, and warp
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerParallaxRef.current.x = (e.clientX / window.innerWidth - 0.5) * 60;
      pointerParallaxRef.current.y = (e.clientY / window.innerHeight - 0.5) * 40;
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Canvas animation for streaks, rings, warp, and crystal shatter
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const streaks: Streak[] = Array.from({ length: 65 }, (_, i) => ({
      angle: (i / 65) * Math.PI * 2 + Math.random() * 0.15,
      dist: 12 + Math.random() * 140,
      speed: 7.5 + Math.random() * 12,
      width: 6 + Math.random() * 14,
      length: 85 + Math.random() * 210,
      color: STREAK_COLORS[i % STREAK_COLORS.length],
    }));

    const shards = Array.from({ length: 54 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 2.4,
      vy: (Math.random() - 0.5) * 2.4 - 0.9,
      size: 7 + Math.random() * 18,
      rot: Math.random() * Math.PI,
      alpha: 0.78 + Math.random() * 0.22,
    }));

    let tick = 0;

    const render = () => {
      tick += 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2 + pointerParallaxRef.current.x;
      const cy = h / 2 + pointerParallaxRef.current.y;

      ctx.clearRect(0, 0, w, h);

      if (stage === 'streaks') {
        const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, Math.max(w, h) * 0.75);
        bg.addColorStop(0, '#ffffff');
        bg.addColorStop(1, '#e2e8f0');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        streaks.forEach((s) => {
          s.dist += s.speed;
          if (s.dist > Math.max(w, h) * 0.85) {
            s.dist = 14 + Math.random() * 45;
          }
          const x1 = cx + Math.cos(s.angle) * s.dist;
          const y1 = cy + Math.sin(s.angle) * s.dist;
          const x2 = cx + Math.cos(s.angle) * (s.dist + s.length * (s.dist / 280));
          const y2 = cy + Math.sin(s.angle) * (s.dist + s.length * (s.dist / 280));

          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.width * Math.min(2.1, 0.5 + s.dist / 320);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        });
      } else if (stage === 'rings') {
        const bg = ctx.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, Math.max(w, h) * 0.75);
        bg.addColorStop(0, '#f8fafc');
        bg.addColorStop(1, '#cbd5e1');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        const drawRingSystem = (
          rx: number,
          ry: number,
          radius: number,
          rotOffset: number,
          speedScale: number
        ) => {
          ctx.save();
          ctx.translate(rx, ry);

          const arcs = [
            { r: radius, width: 16, color: '#38bdf8', start: 0.2, end: 1.9 },
            { r: radius * 0.82, width: 12, color: '#a855f7', start: 1.1, end: 2.8 },
            { r: radius * 0.65, width: 10, color: '#22d3ee', start: 2.4, end: 4.5 },
            { r: radius * 0.48, width: 14, color: '#86efac', start: 0.4, end: 2.3 },
          ];

          arcs.forEach((a, idx) => {
            ctx.save();
            ctx.rotate(tick * speedScale * (idx % 2 === 0 ? 0.018 : -0.022) + rotOffset);
            ctx.strokeStyle = a.color;
            ctx.lineWidth = a.width;
            ctx.beginPath();
            ctx.arc(0, 0, a.r, a.start, a.end);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, a.r, a.start + Math.PI, a.end + Math.PI);
            ctx.stroke();
            ctx.restore();
          });

          ctx.restore();
        };

        const mainX = w / 2 - w * 0.12;
        const mainY = h / 2;
        drawRingSystem(mainX, mainY, Math.min(w, h) * 0.26, 0, ringCalibrated ? 1.8 : 0.7);

        if (ringCalibrated) {
          drawRingSystem(
            w / 2 + w * 0.21,
            h / 2 - h * 0.08,
            Math.min(w, h) * 0.15,
            1.2,
            1.6
          );
          drawRingSystem(
            w / 2 + w * 0.22,
            h / 2 + h * 0.18,
            Math.min(w, h) * 0.11,
            2.1,
            1.9
          );
        }
      } else if (stage === 'warp') {
        const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.75);
        bg.addColorStop(0, '#ffffff');
        bg.addColorStop(0.25, '#67e8f9');
        bg.addColorStop(0.7, '#0284c7');
        bg.addColorStop(1, '#1e3a8a');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 42; i++) {
          const ang = (i / 42) * Math.PI * 2 + tick * 0.006;
          const r1 = 20 + ((tick * 10 + i * 23) % 280);
          const r2 = r1 + 260;
          ctx.strokeStyle = i % 3 === 0 ? '#ffffff' : '#38bdf8';
          ctx.lineWidth = i % 3 === 0 ? 5 : 9;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
          ctx.stroke();
        }
      } else if (stage === 'shatter') {
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#38bdf8');
        sky.addColorStop(0.6, '#bae6fd');
        sky.addColorStop(1, '#e0f2fe');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        shards.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.alpha = Math.max(0, p.alpha - 0.011);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot + tick * 0.02);
          ctx.fillStyle = `rgba(224, 242, 254, ${p.alpha})`;
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 16;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.6, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.6, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [stage, ringCalibrated]);

  const nowStr = new Date().toTimeString().slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="fixed inset-0 z-50 overflow-hidden select-none"
    >
      {/* Top-right Skip + Audio controls */}
      <div className="fixed top-4 right-5 z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setSoundOn(saoAudio.toggle())}
          className="flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 font-sao text-xs font-bold tracking-wider text-slate-800 shadow hover:bg-white transition"
        >
          {soundOn ? (
            <Volume2 className="h-3.5 w-3.5 text-sky-600" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-slate-500" />
          )}
          <span>{soundOn ? 'SFX ON' : 'SFX'}</span>
        </button>
        <button
          type="button"
          onClick={onComplete}
          className="rounded-full bg-amber-400/95 px-4 py-1.5 font-sao text-xs font-bold tracking-wider text-slate-950 shadow hover:bg-amber-300 transition"
        >
          SKIP [ESC]
        </button>
      </div>

      {/* Canvas for Streaks, Rings, Warp, and Shatter */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full ${
          stage === 'streaks' || stage === 'rings' || stage === 'warp' || stage === 'shatter'
            ? 'block'
            : 'hidden'
        }`}
      />

      {/* Stage 1: Interactive NerveGear Visor ("Link Start!") */}
      <AnimatePresence>
        {stage === 'visor' && (
          <motion.div
            key="visor"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-[#0b131b] via-[#131d27] to-[#080d14] p-7 text-slate-200"
          >
            <div className="flex items-center justify-between">
              <div className="font-sao text-4xl font-bold tracking-widest text-slate-200/90">
                {nowStr}
              </div>
              <div className="flex items-center gap-2 rounded border border-slate-400/40 px-2.5 py-1 text-slate-200">
                <BatteryCharging className="h-5 w-5" />
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-4">
              <p className="font-mono text-xs tracking-[0.28em] text-cyan-300/80 uppercase">
                NERVE_GEAR // READY FOR FULL DIVE
              </p>
              <motion.button
                type="button"
                onClick={startDive}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="group relative rounded-full border-2 border-cyan-300/75 bg-cyan-500/15 px-10 py-4 font-sao text-4xl md:text-5xl font-bold tracking-wider text-white shadow-[0_0_35px_rgba(34,211,238,0.45)] hover:bg-cyan-400/25 hover:border-white transition"
              >
                Link Start!
              </motion.button>
              <span className="font-mono text-[11px] text-slate-400">
                CLICK &ldquo;Link Start!&rdquo; OR PRESS [ENTER]
              </span>
            </div>

            <div className="text-center pb-2 font-mono text-xs text-slate-500">
              PORTFOLIO SYSTEM // {playerProfile.name}
            </div>
          </motion.div>
        )}

        {/* Stage 3 Overlay: Interactive "Touch" Calibration Button inside the Rings */}
        {stage === 'rings' && (
          <motion.div
            key="rings-ui"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
          >
            <button
              type="button"
              onClick={handleRingTouch}
              style={{ left: '38%', top: '50%' }}
              className={`pointer-events-auto -translate-x-1/2 -translate-y-1/2 absolute px-8 py-2.5 font-sao text-3xl font-bold tracking-wider border-2 shadow-xl transition ${
                ringCalibrated
                  ? 'bg-emerald-100/95 border-emerald-400 text-emerald-700 scale-105'
                  : 'bg-emerald-50/95 border-sky-400 text-teal-800 hover:bg-amber-400 hover:text-white hover:border-white animate-pulse'
              }`}
            >
              {ringCalibrated ? 'OK' : 'Touch'}
            </button>

            {ringCalibrated && (
              <>
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  style={{ left: '71%', top: '42%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 bg-emerald-100/95 border-2 border-sky-400 px-5 py-1 font-sao text-xl font-bold text-teal-800 shadow"
                >
                  OK
                </motion.div>
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.18 }}
                  style={{ left: '72%', top: '68%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 bg-emerald-100/95 border-2 border-sky-400 px-4 py-0.5 font-sao text-lg font-bold text-teal-800 shadow"
                >
                  OK
                </motion.div>
              </>
            )}

            {!ringCalibrated && (
              <div className="fixed bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-white/85 px-5 py-1.5 font-sao text-sm font-bold tracking-wider text-slate-700 shadow">
                CLICK &ldquo;Touch&rdquo; OR PRESS [ENTER] TO CALIBRATE
              </div>
            )}
          </motion.div>
        )}

        {/* Stage 4: Interactive Blue SAO Language / Login / Character Creation Prompts */}
        {stage === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#f8fafc_0%,#cbd5e1_100%)] p-6"
          >
            {loginStep === 1 && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#1d6fa5] px-8 py-2.5 font-sao text-2xl font-bold tracking-wider text-white shadow-lg">
                    Language
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      saoAudio.playConfirm();
                      setLoginStep(2);
                    }}
                    onMouseEnter={() => saoAudio.playHover()}
                    className="rounded-lg bg-[#29a3d8] px-8 py-2.5 font-sao text-2xl font-bold tracking-wider text-white shadow-lg ring-2 ring-white/80 hover:bg-[#eaa424] transition"
                  >
                    ▶ English
                  </button>
                </div>
                <span className="font-mono text-xs text-slate-600">
                  SELECT LANGUAGE OR PRESS [ENTER]
                </span>
              </motion.div>
            )}

            {loginStep === 2 && (
              <motion.form
                onSubmit={(e) => {
                  e.preventDefault();
                  saoAudio.playConfirm();
                  setLoginStep(3);
                }}
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-md rounded-xl bg-[#1b74a8] p-6 text-white shadow-2xl border border-sky-300/50 space-y-4"
              >
                <div className="flex items-center gap-6">
                  <div className="font-sao text-3xl font-bold tracking-wide">Log in_::</div>
                  <div className="flex-1 space-y-2.5 text-sm font-mono">
                    <div>
                      <div className="text-sky-100 text-xs mb-0.5">:account</div>
                      <input
                        type="text"
                        value={accountName}
                        onChange={(e) => setAccountName(e.target.value)}
                        className="w-full rounded bg-white px-3 py-1 text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                    <div>
                      <div className="text-sky-100 text-xs mb-0.5">:password</div>
                      <input
                        type="password"
                        defaultValue="aincrad2026"
                        className="w-full rounded bg-white px-3 py-1 text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    onMouseEnter={() => saoAudio.playHover()}
                    className="rounded-md bg-[#2ec4f1] px-6 py-1.5 font-sao text-lg font-bold tracking-wider text-white ring-2 ring-white/80 hover:bg-[#eaa424] transition"
                  >
                    CONNECT ▶
                  </button>
                </div>
              </motion.form>
            )}

            {loginStep === 3 && (
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center gap-3 w-full max-w-lg"
              >
                <div className="rounded-lg bg-[#1b74a8] px-7 py-1.5 font-sao text-xl font-bold tracking-wider text-white shadow">
                  Character Creation
                </div>
                <div className="w-full rounded-xl bg-[#1b74a8] p-6 text-center text-white shadow-2xl border border-sky-300/40">
                  <p className="font-sao text-xl tracking-wide text-sky-50">
                    You have character data from the portfolio build.
                    <br />
                    Would you like to load it?
                  </p>
                  <div className="mx-auto mt-4 w-64 rounded bg-[#27a8db] py-1.5 font-sao text-2xl font-bold tracking-wider text-white shadow">
                    {accountName || playerProfile.shortName} (CSE)
                  </div>

                  {noWarning && (
                    <p className="mt-3 font-mono text-xs text-amber-200">
                      Initializing existing character profile anyway...
                    </p>
                  )}

                  <div className="mt-5 flex justify-center gap-8">
                    <button
                      type="button"
                      onClick={() => handleConfirmCharacter(true)}
                      onMouseEnter={() => saoAudio.playHover()}
                      className="rounded-md bg-[#2ec4f1] px-7 py-1 font-sao text-xl font-bold text-white ring-2 ring-white shadow hover:bg-[#eaa424] transition"
                    >
                      YES
                    </button>
                    <button
                      type="button"
                      onClick={() => handleConfirmCharacter(false)}
                      onMouseEnter={() => saoAudio.playHover()}
                      className="rounded-md bg-[#2492c2]/80 px-7 py-1 font-sao text-xl font-bold text-sky-100 hover:bg-rose-500 hover:text-white transition"
                    >
                      NO
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Stage 5: Welcome to Sword Art Online */}
        {stage === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#737373_0%,#404040_100%)] px-6 text-center"
          >
            <motion.h1
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="font-sao text-5xl md:text-7xl font-extrabold tracking-wider text-[#171717] drop-shadow-[0_2px_0_rgba(255,255,255,0.22)]"
            >
              Welcome to Sword Art Online !
            </motion.h1>
            <div className="mt-3 h-0.5 w-full max-w-xl bg-gradient-to-r from-transparent via-neutral-900/40 to-transparent" />
            <p className="mt-2 font-mono text-xs tracking-[0.3em] text-neutral-900/80 uppercase">
              AINCRAD PORTFOLIO // {playerProfile.name}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
