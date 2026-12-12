import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Box, Compass, LayoutList, ArrowUpRight } from 'lucide-react';
import { projects, type ProjectItem } from '../data/portfolioData';
import { saoAudio } from '../audio/saoAudio';
import { AincradGallery3D } from './AincradGallery3D';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const [viewMode, setViewMode] = useState<'3d' | 'list'>('3d');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [jumpTarget, setJumpTarget] = useState<{ index: number; nonce: number } | null>(null);

  const handleJump = useCallback((idx: number) => {
    saoAudio.playPanelOpen();
    setActiveIndex(idx);
    setJumpTarget((prev) => ({ index: idx, nonce: (prev?.nonce ?? 0) + 1 }));
  }, []);

  const handleStepModal = useCallback(
    (dir: -1 | 1) => {
      if (!selectedProject) return;
      const cur = projects.findIndex((p) => p.id === selectedProject.id);
      const nextIdx = (cur + dir + projects.length) % projects.length;
      setSelectedProject(projects[nextIdx]);
      setActiveIndex(nextIdx);
      setJumpTarget((prev) => ({ index: nextIdx, nonce: (prev?.nonce ?? 0) + 1 }));
    },
    [selectedProject]
  );

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#060913]">
      {/* Top Floating Gallery Control Bar (Shutabug-style Gallery / List Switcher + Floor Rail) */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 flex flex-wrap items-center justify-center gap-3 px-4 w-full max-w-4xl pointer-events-none">
        <div className="pointer-events-auto sao-window rounded-full p-1 flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              saoAudio.playPanelOpen();
              setViewMode('3d');
            }}
            onMouseEnter={() => saoAudio.playHover()}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 font-sao text-sm font-bold tracking-wider transition ${
              viewMode === '3d'
                ? 'bg-[#eaa424] text-white shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            <span>3D GALLERY</span>
          </button>
          <button
            type="button"
            onClick={() => {
              saoAudio.playPanelOpen();
              setViewMode('list');
            }}
            onMouseEnter={() => saoAudio.playHover()}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 font-sao text-sm font-bold tracking-wider transition ${
              viewMode === 'list'
                ? 'bg-[#eaa424] text-white shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutList className="h-3.5 w-3.5" />
            <span>LIST VIEW</span>
          </button>
        </div>

        {viewMode === '3d' && (
          <div className="pointer-events-auto sao-window rounded-full px-2 py-1 flex items-center gap-1.5">
            {projects.map((p, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleJump(idx)}
                  onMouseEnter={() => saoAudio.playHover()}
                  className={`rounded-full px-3 py-1 font-sao text-xs font-bold tracking-wider transition ${
                    isActive
                      ? 'bg-[#eaa424] text-white shadow'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  F0{idx + 1}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Stage: 3D Walkable Aincrad Corridor OR List View */}
      {viewMode === '3d' ? (
        <>
          <AincradGallery3D
            projects={projects}
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
            activeIndex={activeIndex}
            onActiveIndexChange={setActiveIndex}
            jumpTarget={jumpTarget}
          />

          <div className="pointer-events-none fixed bottom-5 left-1/2 -translate-x-1/2 z-20">
            <div className="sao-window rounded-full px-5 py-2 flex items-center gap-2.5 font-sao text-sm font-bold tracking-wider text-slate-700 whitespace-nowrap">
              <Compass className="h-4 w-4 text-amber-600" />
              <span>SCROLL / W·S TO WALK • DRAG TO LOOK • CLICK MONOLITH TO INSPECT</span>
            </div>
          </div>
        </>
      ) : (
        <div className="h-full w-full overflow-y-auto pt-36 pb-16 px-6 md:px-14 bg-gradient-to-b from-slate-900 to-[#060913]">
          <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj, idx) => (
              <motion.article
                key={proj.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => {
                  saoAudio.playPanelOpen();
                  setSelectedProject(proj);
                }}
                onMouseEnter={() => saoAudio.playHover()}
                className="group cursor-pointer sao-window rounded-sm p-6 hover:border-amber-400 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-sky-700">
                      {proj.floor} // {proj.category}
                    </span>
                    <span className="rounded border border-amber-300 bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800">
                      {proj.status}
                    </span>
                  </div>

                  <h2 className="mt-2 font-sao text-2xl font-extrabold text-slate-900 group-hover:text-amber-600 transition flex items-center justify-between gap-2">
                    <span>{proj.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 group-hover:opacity-100" />
                  </h2>
                  <p className="mt-0.5 font-mono text-xs text-slate-600">{proj.subtitle}</p>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">{proj.summary}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-300/70 pt-4">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-300 bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      )}

      {/* Project Inspection Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onPrev={() => handleStepModal(-1)}
            onNext={() => handleStepModal(1)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
