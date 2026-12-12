import { lazy, Suspense, useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LinkStartBoot } from './components/LinkStartBoot';
import { SaoHud } from './components/SaoHud';
import { HomeSection } from './components/HomeSection';
import { ContactsSection } from './components/ContactsSection';
import { type SectionId } from './data/portfolioData';

const AincradWorldBackdrop = lazy(() =>
  import('./components/AincradWorldBackdrop').then((m) => ({ default: m.AincradWorldBackdrop }))
);

const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);

const BOOT_SESSION_KEY = 'sao_link_start_seen';

export default function App() {
  const [showBoot, setShowBoot] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(BOOT_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [worldInspectMode, setWorldInspectMode] = useState<boolean>(false);

  const handleBootComplete = useCallback(() => {
    try {
      sessionStorage.setItem(BOOT_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setShowBoot(false);
  }, []);

  const handleReplayBoot = useCallback(() => {
    setShowBoot(true);
  }, []);

  const handleNavigate = useCallback((section: SectionId) => {
    setWorldInspectMode(false);
    setActiveSection(section);
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#93c5fd]">
      <AnimatePresence mode="wait">
        {showBoot ? (
          <LinkStartBoot key="boot" onComplete={handleBootComplete} />
        ) : (
          <motion.div
            key="system-shell"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full"
          >
            {/* Living 3D Virtual World backdrop for Home & Contacts (unmounted in 3D Projects Hall) */}
            {activeSection !== 'projects' && (
              <Suspense fallback={<div className="fixed inset-0 bg-sky-300" />}>
                <AincradWorldBackdrop />
              </Suspense>
            )}

            <SaoHud
              activeSection={activeSection}
              onNavigate={handleNavigate}
              onReplayBoot={handleReplayBoot}
              worldInspectMode={worldInspectMode}
              onToggleWorldInspect={() => setWorldInspectMode((v) => !v)}
            />

            <AnimatePresence mode="wait">
              {activeSection === 'home' && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <HomeSection
                    onNavigate={handleNavigate}
                    worldInspectMode={worldInspectMode}
                  />
                </motion.div>
              )}

              {activeSection === 'projects' && (
                <motion.div
                  key="projects"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Suspense
                    fallback={
                      <div className="flex h-screen w-screen items-center justify-center bg-[#060913] font-sao text-xl tracking-widest text-cyan-300">
                        TELEPORTING TO AINCRAD GALLERY FLOOR...
                      </div>
                    }
                  >
                    <ProjectsSection />
                  </Suspense>
                </motion.div>
              )}

              {activeSection === 'contacts' && (
                <motion.div
                  key="contacts"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <ContactsSection onNavigate={handleNavigate} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
