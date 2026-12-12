import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, RotateCcw, Eye, EyeOff, Plus, Compass } from 'lucide-react';
import { playerProfile, type SectionId } from '../data/portfolioData';
import { saoAudio } from '../audio/saoAudio';

interface SaoHudProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onReplayBoot: () => void;
  worldInspectMode: boolean;
  onToggleWorldInspect: () => void;
}

export function SaoHud({
  activeSection,
  onNavigate,
  onReplayBoot,
  worldInspectMode,
  onToggleWorldInspect,
}: SaoHudProps) {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(saoAudio.isEnabled());
  const [clock, setClock] = useState<string>(() => {
    const d = new Date();
    return `${d.toTimeString().slice(0, 5)} / ${d.toISOString().slice(0, 10)}`;
  });

  useEffect(() => {
    const t = window.setInterval(() => {
      const d = new Date();
      setClock(`${d.toTimeString().slice(0, 5)} / ${d.toISOString().slice(0, 10)}`);
    }, 15000);
    return () => window.clearInterval(t);
  }, []);

  const handleToggleSound = () => {
    setSoundEnabled(saoAudio.toggle());
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed top-4 left-4 right-4 z-30 flex flex-wrap items-start justify-between gap-3 pointer-events-none"
    >
      {/* Top-Left Authentic SAO HP & Status Bar (from reference UI image) */}
      <div className="pointer-events-auto flex flex-col gap-1.5">
        <div className="font-sao text-xs font-bold tracking-wider text-white drop-shadow-[0_1px_4px_rgba(15,23,42,0.75)] pl-1">
          {clock}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              saoAudio.playPanelOpen();
              onNavigate('home');
            }}
            onMouseEnter={() => saoAudio.playHover()}
            title="Return to Status Window"
            className="flex h-8 w-8 items-center justify-center rounded-sm bg-white/90 text-slate-700 shadow-md border border-slate-300 hover:bg-amber-400 hover:text-white hover:border-amber-300 transition"
          >
            <Plus className="h-4 w-4" />
          </button>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 bg-slate-200/85 backdrop-blur-md border border-white/80 rounded-sm px-2.5 py-1 shadow-md">
              <span className="font-sao text-base font-bold tracking-wide text-slate-800 leading-none min-w-[68px]">
                {playerProfile.shortName}
              </span>
              <div className="sao-hp-track w-36 sm:w-48 h-3.5">
                <div className="sao-hp-fill h-full w-[94%]" />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pr-2 pt-0.5 font-sao text-xs font-bold tracking-wide text-white drop-shadow-[0_1px_4px_rgba(15,23,42,0.85)]">
              <span>940 / 1000</span>
              <span>Lv: {playerProfile.level}</span>
            </div>
          </div>

          <div className="hidden sm:flex items-center justify-center sao-hex-badge px-4 py-1.5 text-xs font-sao font-bold tracking-wider text-fuchsia-300 shadow-lg">
            System Object
          </div>
        </div>
      </div>

      {/* Top-Right Circular SAO Utility Controls (no side panel!) */}
      <div className="pointer-events-auto flex items-center gap-2.5">
        {activeSection !== 'home' && (
          <button
            type="button"
            onClick={() => {
              saoAudio.playPanelOpen();
              onNavigate('home');
            }}
            onMouseEnter={() => saoAudio.playHover()}
            className="flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 font-sao text-sm font-bold tracking-wider text-slate-800 shadow-md border border-white hover:bg-amber-400 hover:text-white transition"
          >
            <Compass className="h-4 w-4" />
            <span>PLAZA STATUS</span>
          </button>
        )}

        {activeSection === 'home' && (
          <button
            type="button"
            onClick={() => {
              saoAudio.playHover();
              onToggleWorldInspect();
            }}
            title="Hide/Show Status Window to look around Virtual World"
            className="flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 font-sao text-sm font-bold tracking-wider text-slate-800 shadow-md border border-white hover:bg-amber-400 hover:text-white transition"
          >
            {worldInspectMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            <span>{worldInspectMode ? 'OPEN STATUS' : 'VIEW WORLD'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleToggleSound}
          onMouseEnter={() => saoAudio.playHover()}
          title="Toggle SAO UI Sound"
          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-md transition ${
            soundEnabled
              ? 'border-white bg-[#eaa424] text-white'
              : 'border-white/90 bg-white/80 text-slate-600 hover:bg-white'
          }`}
        >
          {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => {
            saoAudio.playLinkStart();
            onReplayBoot();
          }}
          onMouseEnter={() => saoAudio.playHover()}
          title="Replay Link Start Dive"
          className="flex items-center gap-1.5 rounded-full border-2 border-white/90 bg-white/85 px-3.5 py-2 font-sao text-sm font-bold tracking-wider text-slate-800 shadow-md hover:bg-[#eaa424] hover:text-white transition"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">LINK START</span>
        </button>
      </div>
    </motion.header>
  );
}
