import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Code2, ExternalLink, Layers, X } from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';
import { saoAudio } from '../audio/saoAudio';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        saoAudio.playClose();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        saoAudio.playHover();
        onPrev();
      } else if (e.key === 'ArrowRight') {
        saoAudio.playHover();
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onPrev, onNext]);

  const statusTone =
    project.status === 'IN DEVELOPMENT'
      ? 'bg-amber-100 text-amber-800 border-amber-300'
      : project.status === 'ACTIVE'
        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
        : 'bg-sky-100 text-sky-800 border-sky-300';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 md:p-8"
      onClick={() => {
        saoAudio.playClose();
        onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl sao-window rounded-sm overflow-hidden max-h-[88vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-300/80 px-6 py-4 bg-white/75">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-mono text-xs font-semibold text-sky-700 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" /> {project.floor} // {project.category}
              </span>
              <span className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${statusTone}`}>
                {project.status}
              </span>
            </div>
            <h2 className="mt-1 font-sao text-3xl font-extrabold tracking-wide text-slate-900 leading-none">
              {project.title}
            </h2>
            <p className="mt-1 font-mono text-xs text-slate-600">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              saoAudio.playClose();
              onClose();
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-rose-600 text-white shadow hover:bg-rose-500 transition"
            aria-label="Close Quest Modal"
          >
            <X className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 overflow-y-auto text-slate-700">
          <p className="leading-relaxed text-slate-800">{project.summary}</p>

          <div>
            <h3 className="font-sao text-base font-bold uppercase tracking-wider text-amber-700 mb-2">
              Quest Objectives & Implementation
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded bg-slate-900 p-4 border border-slate-700">
            <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-300 mb-2">
              <Code2 className="h-3.5 w-3.5" />
              <span>SYSTEM KERNEL SNIPPET</span>
            </div>
            <pre className="font-mono text-xs text-slate-100 overflow-x-auto leading-relaxed">
              {project.codePreview.join('\n')}
            </pre>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-slate-300 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-800 shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="sao-window-drawer px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                saoAudio.playPanelOpen();
                onPrev();
              }}
              className="flex items-center gap-1 rounded bg-white px-3.5 py-1.5 font-sao text-sm font-bold text-slate-800 shadow-sm hover:bg-[#eaa424] hover:text-white transition"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>PREV FLOOR</span>
            </button>
            <button
              type="button"
              onClick={() => {
                saoAudio.playPanelOpen();
                onNext();
              }}
              className="flex items-center gap-1 rounded bg-white px-3.5 py-1.5 font-sao text-sm font-bold text-slate-800 shadow-sm hover:bg-[#eaa424] hover:text-white transition"
            >
              <span>NEXT FLOOR</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded bg-[#eaa424] px-4 py-1.5 font-sao text-sm font-bold text-white shadow hover:bg-amber-500 transition"
              >
                <span>SOURCE</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                saoAudio.playClose();
                onClose();
              }}
              className="rounded bg-white px-4 py-1.5 font-sao text-sm font-bold text-slate-700 shadow-sm hover:bg-slate-800 hover:text-white transition"
            >
              CLOSE [ESC]
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
