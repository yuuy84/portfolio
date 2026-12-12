import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Users,
  MessageSquare,
  MapPin,
  Cpu,
  GraduationCap,
  Briefcase,
  ArrowRight,
  Award,
  Sparkles,
} from 'lucide-react';
import {
  certifications,
  educationList,
  playerProfile,
  projects,
  skillGroups,
  workExperience,
  type SectionId,
} from '../data/portfolioData';
import { saoAudio } from '../audio/saoAudio';

interface HomeSectionProps {
  onNavigate: (section: SectionId) => void;
  worldInspectMode: boolean;
}

type StatusTab = 'overview' | 'skills' | 'education' | 'experience';

export function HomeSection({ onNavigate, worldInspectMode }: HomeSectionProps) {
  const [statusTab, setStatusTab] = useState<StatusTab>('overview');
  const [activeSkillGroup, setActiveSkillGroup] = useState<string>(skillGroups[0].id);

  if (worldInspectMode) {
    return (
      <div className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 z-20">
        <div className="sao-window rounded-full px-6 py-2 font-sao text-base font-bold tracking-wider text-slate-700">
          TOWN OF BEGINNINGS // MOVE CURSOR TO LOOK AROUND VIRTUAL WORLD
        </div>
      </div>
    );
  }

  const menuRows: {
    id: string;
    label: string;
    active: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'overview',
      label: 'Status Overview',
      active: statusTab === 'overview',
      onClick: () => setStatusTab('overview'),
    },
    {
      id: 'skills',
      label: 'Skills & Arsenal',
      active: statusTab === 'skills',
      onClick: () => setStatusTab('skills'),
    },
    {
      id: 'education',
      label: 'Education & Certs',
      active: statusTab === 'education',
      onClick: () => setStatusTab('education'),
    },
    {
      id: 'experience',
      label: 'Field Experience',
      active: statusTab === 'experience',
      onClick: () => setStatusTab('experience'),
    },
    {
      id: 'projects',
      label: 'Projects [3D Walk]',
      active: false,
      onClick: () => onNavigate('projects'),
    },
    {
      id: 'contacts',
      label: 'Mail Box / Contact',
      active: false,
      onClick: () => onNavigate('contacts'),
    },
  ];

  const circleIcons: {
    id: string;
    title: string;
    icon: typeof User;
    active: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'status',
      title: 'Status Overview',
      icon: User,
      active: statusTab === 'overview',
      onClick: () => setStatusTab('overview'),
    },
    {
      id: 'skills',
      title: 'Skills & Guild',
      icon: Users,
      active: statusTab === 'skills',
      onClick: () => setStatusTab('skills'),
    },
    {
      id: 'contacts',
      title: 'Mail Box / Contact',
      icon: MessageSquare,
      active: false,
      onClick: () => onNavigate('contacts'),
    },
    {
      id: 'projects',
      title: 'Walkable 3D Projects',
      icon: MapPin,
      active: false,
      onClick: () => onNavigate('projects'),
    },
    {
      id: 'edu',
      title: 'Education & Experience',
      icon: Cpu,
      active: statusTab === 'education' || statusTab === 'experience',
      onClick: () => setStatusTab('education'),
    },
  ];

  const currentSkill = skillGroups.find((g) => g.id === activeSkillGroup) ?? skillGroups[0];

  return (
    <div className="relative z-20 flex h-screen w-screen items-center justify-center pt-20 pb-8 px-4 md:px-10 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.38, ease: 'easeOut' }}
        className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-5 w-full max-w-6xl"
      >
        {/* 1. Floating SAO Vertical Menu Stack + Circular Icon Row (from Reference UI Image) */}
        <div className="flex flex-col items-center gap-4 shrink-0">
          <div className="flex items-stretch gap-2">
            <div className="flex flex-col gap-1.5 w-48">
              {menuRows.map((row) => (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => {
                    saoAudio.playPanelOpen();
                    row.onClick();
                  }}
                  onMouseEnter={() => saoAudio.playHover()}
                  className={`relative px-4 py-2 text-left font-sao text-lg font-bold tracking-wide transition shadow-md ${
                    row.active
                      ? 'bg-[#eaa424] text-white sao-notch-left-amber'
                      : 'bg-white/85 text-slate-700 hover:bg-[#f5b731] hover:text-white'
                  }`}
                >
                  {row.label}
                </button>
              ))}
            </div>

            {/* Thin SAO scrollbar track beside menu */}
            <div className="hidden sm:flex flex-col items-center justify-center py-1">
              <div className="relative h-full w-0.5 bg-white/75 rounded-full">
                <div className="absolute top-2 -left-1 h-3.5 w-2.5 rounded-sm bg-white shadow border border-slate-300" />
              </div>
            </div>
          </div>

          {/* 5 Circular SAO Icon Buttons */}
          <div className="flex items-center gap-2.5">
            {circleIcons.map((btn) => {
              const Icon = btn.icon;
              return (
                <button
                  key={btn.id}
                  type="button"
                  title={btn.title}
                  onClick={() => {
                    saoAudio.playPanelOpen();
                    btn.onClick();
                  }}
                  onMouseEnter={() => saoAudio.playHover()}
                  className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 shadow-md transition ${
                    btn.active
                      ? 'border-white bg-[#eaa424] text-white scale-105'
                      : 'border-white/90 bg-white/80 text-slate-600 hover:bg-[#eaa424] hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Authentic Two-Part SAO Status Window (Kirito Card + Attached Info Drawer) */}
        <div className="flex flex-col md:flex-row items-stretch gap-4 w-full max-w-4xl">
          {/* Left Character Silhouette Window */}
          <div className="relative sao-window sao-notch-right rounded-sm w-full md:w-64 shrink-0 flex flex-col justify-between overflow-visible">
            <div>
              <div className="px-5 pt-3.5 pb-2 text-center border-b border-slate-300/80">
                <div className="font-sao text-xl font-bold tracking-wide text-slate-800">
                  {playerProfile.shortName}
                </div>
              </div>

              {/* Standing Silhouette Avatar + Ground Reflection (matching Kirito window in reference) */}
              <div className="relative flex flex-col items-center justify-center py-6 px-4 bg-gradient-to-b from-white/70 to-slate-100/70">
                <svg
                  viewBox="0 0 120 220"
                  className="h-40 w-24 drop-shadow-[0_6px_8px_rgba(15,23,42,0.18)]"
                  aria-label="Player Silhouette"
                >
                  <defs>
                    <linearGradient id="saoSilhouette" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#334155" />
                      <stop offset="100%" stopColor="#64748b" />
                    </linearGradient>
                  </defs>
                  {/* Head */}
                  <circle cx="60" cy="24" r="14" fill="url(#saoSilhouette)" />
                  {/* Neck & Shoulders */}
                  <path
                    d="M34 52 Q60 40 86 52 L96 112 L84 114 L78 68 L74 128 L82 204 L68 206 L60 142 L52 206 L38 204 L46 128 L42 68 L36 114 L24 112 Z"
                    fill="url(#saoSilhouette)"
                  />
                </svg>
                {/* Ground reflection */}
                <div className="h-3 w-20 rounded-full bg-slate-400/35 blur-[2px] -mt-1" />
              </div>
            </div>

            {/* Bottom Grey Drawer */}
            <div className="sao-window-drawer px-4 py-3.5 text-xs space-y-1.5 text-slate-700">
              <div className="flex justify-between font-semibold">
                <span>CLASS</span>
                <span className="text-slate-900">B.Tech CSE (IoT)</span>
              </div>
              <div className="flex justify-between">
                <span>GUILD</span>
                <span className="font-medium text-slate-900">{playerProfile.guild}</span>
              </div>
              <div className="flex justify-between">
                <span>ZONE</span>
                <span className="font-medium text-slate-900">Navi Mumbai</span>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    saoAudio.playConfirm();
                    onNavigate('projects');
                  }}
                  onMouseEnter={() => saoAudio.playHover()}
                  className="w-full flex items-center justify-center gap-1.5 rounded-sm bg-[#eaa424] py-2 font-sao text-base font-bold tracking-wider text-white shadow hover:bg-amber-500 transition"
                >
                  <span>ENTER 3D PROJECTS</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Attached SAO Status Information Window (Shows ALL CV Info) */}
          <div className="sao-window rounded-sm flex-1 flex flex-col max-h-[72vh] overflow-hidden">
            {/* Window Title Bar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-300/80 bg-white/60">
              <span className="font-sao text-xl font-bold tracking-wide text-slate-800">
                {statusTab === 'overview' && 'Player Information // Status'}
                {statusTab === 'skills' && 'Skill Tree & Equipments'}
                {statusTab === 'education' && 'Education & Certifications'}
                {statusTab === 'experience' && 'Work Experience & Log'}
              </span>
              <span className="font-mono text-[11px] font-semibold text-amber-600 bg-amber-100 px-2.5 py-0.5 rounded">
                {playerProfile.rank}
              </span>
            </div>

            {/* Scrollable Body */}
            <div className="p-5 overflow-y-auto space-y-4 text-sm text-slate-700">
              {statusTab === 'overview' && (
                <>
                  <div>
                    <h1 className="font-sao text-3xl font-extrabold tracking-wide text-slate-900 leading-none">
                      {playerProfile.name}
                    </h1>
                    <p className="mt-1 font-mono text-xs font-semibold text-sky-700">
                      {playerProfile.title}
                    </p>
                    <p className="mt-3 leading-relaxed text-slate-700">{playerProfile.summary}</p>
                  </div>

                  {/* Quick Stats Grid */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded bg-slate-200/75 p-3 text-center border border-slate-300/70">
                      <div className="font-sao text-2xl font-bold text-slate-900">04</div>
                      <div className="font-mono text-[10px] text-slate-600">PROJECTS</div>
                    </div>
                    <div className="rounded bg-slate-200/75 p-3 text-center border border-slate-300/70">
                      <div className="font-sao text-2xl font-bold text-amber-600">14</div>
                      <div className="font-mono text-[10px] text-slate-600">LANGUAGES</div>
                    </div>
                    <div className="rounded bg-slate-200/75 p-3 text-center border border-slate-300/70">
                      <div className="font-sao text-2xl font-bold text-sky-700">06</div>
                      <div className="font-mono text-[10px] text-slate-600">OS PLATFORMS</div>
                    </div>
                  </div>

                  {/* Quick Quest Preview Strip */}
                  <div className="border-t border-slate-300/70 pt-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-sao text-base font-bold text-slate-800 flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4 text-amber-500" />
                        ACTIVE & CLEARED QUESTS
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          saoAudio.playPanelOpen();
                          onNavigate('projects');
                        }}
                        className="font-mono text-xs font-semibold text-sky-700 hover:text-amber-600"
                      >
                        Walk 3D Gallery →
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {projects.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            saoAudio.playPanelOpen();
                            onNavigate('projects');
                          }}
                          className="text-left rounded bg-slate-100/90 hover:bg-amber-50 border border-slate-300/80 hover:border-amber-400 p-2.5 transition"
                        >
                          <div className="flex justify-between items-center font-mono text-[10px] text-slate-500">
                            <span>{p.floor}</span>
                            <span className="text-amber-600 font-bold">{p.status}</span>
                          </div>
                          <div className="font-semibold text-slate-900 text-xs mt-0.5 truncate">
                            {p.title}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {statusTab === 'skills' && (
                <>
                  <div className="flex flex-wrap gap-1.5">
                    {skillGroups.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => {
                          saoAudio.playHover();
                          setActiveSkillGroup(g.id);
                        }}
                        className={`rounded px-3 py-1 font-sao text-sm font-bold tracking-wide transition ${
                          g.id === activeSkillGroup
                            ? 'bg-[#eaa424] text-white shadow'
                            : 'bg-slate-200/80 text-slate-700 hover:bg-slate-300/80'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>

                  <div className="rounded bg-slate-200/70 p-3 border border-slate-300/70">
                    <div className="flex justify-between font-mono text-xs mb-1.5">
                      <span className="font-bold text-slate-800">{currentSkill.label}</span>
                      <span className="font-bold text-amber-700">{currentSkill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-300 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-lime-500 to-amber-500 transition-all duration-300"
                        style={{ width: `${currentSkill.level}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {currentSkill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-slate-300 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-800 shadow-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </>
              )}

              {statusTab === 'education' && (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {educationList.map((edu) => (
                      <div
                        key={edu.degree}
                        className="rounded border border-slate-300/80 bg-white/80 p-3.5"
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div className="font-bold text-slate-900 flex items-center gap-1.5">
                            <GraduationCap className="h-4 w-4 text-sky-700 shrink-0" />
                            <span>{edu.degree}</span>
                          </div>
                          <span className="shrink-0 rounded bg-sky-100 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-800">
                            {edu.period}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-xs text-slate-600">{edu.institution}</p>
                        {edu.note && <p className="mt-1 text-xs text-slate-500">{edu.note}</p>}
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-slate-300/70 pt-3">
                    <div className="font-sao text-base font-bold text-slate-800 flex items-center gap-1.5 mb-2">
                      <Award className="h-4 w-4 text-amber-600" />
                      <span>CERTIFICATIONS</span>
                    </div>
                    <div className="space-y-1.5">
                      {certifications.map((cert) => (
                        <div
                          key={cert}
                          className="rounded bg-amber-50/90 border border-amber-300/70 px-3 py-2 font-mono text-xs text-slate-800"
                        >
                          {cert}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {statusTab === 'experience' && (
                <div className="space-y-3">
                  {workExperience.map((job) => (
                    <div
                      key={`${job.role}-${job.org}`}
                      className="rounded border border-slate-300/80 bg-white/85 p-3.5"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <div className="font-bold text-slate-900 flex items-center gap-1.5">
                            <Briefcase className="h-4 w-4 text-amber-600 shrink-0" />
                            <span>{job.role}</span>
                          </div>
                          <div className="font-mono text-xs text-sky-700 mt-0.5">{job.org}</div>
                        </div>
                        <span className="rounded bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800">
                          {job.period}
                        </span>
                      </div>
                      <ul className="mt-2.5 space-y-1 text-xs text-slate-700">
                        {job.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
