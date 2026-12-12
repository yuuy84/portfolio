export type SectionId = 'home' | 'projects' | 'about' | 'contacts';

export interface ProjectItem {
  id: string;
  floor: string;
  title: string;
  subtitle: string;
  category: string;
  status: 'CLEARED' | 'ACTIVE' | 'IN DEVELOPMENT';
  accent: string;
  summary: string;
  highlights: string[];
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  codePreview: string[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export const playerProfile = {
  name: 'Mohammad Ali Bilal Lala',
  shortName: 'ALI LALA',
  handle: 'ALI_LALA // SYS_DEV',
  title: 'Computer Science Engineering Student | Software & Systems Developer',
  level: 3,
  rank: 'T.E. // B.TECH CSE (IoT)',
  guild: 'University of Mumbai',
  location: 'Panvel, Navi Mumbai, Maharashtra',
  phone: '+91 96534 94171',
  email: 'alilala7536@gmail.com',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  hp: 94,
  xp: 78,
  summary:
    'B.Tech Computer Science & Engineering student (specialization in Cybersecurity, Blockchain & IoT) at Mumbai University with hands-on experience in systems programming (C, C++, Rust, Python) and web development. Comfortable working across Linux, Windows, and macOS with a Git, Docker, and cloud-based workflow. Seeking an internship or entry-level software engineering role.',
  bootLogs: [
    'NERVE_GEAR // KERNEL v4.12 INITIALIZING...',
    'MOUNTING OS_PROFILES: [ARCH, UBUNTU, DEBIAN, FEDORA, WIN, MACOS]',
    'VERIFYING PLAYER_ID: MOHAMMAD_ALI_BILAL_LALA [T.E. CSE-IoT]',
    'LOADING QUEST_LOG: 04 ARTIFACTS READY IN AINCRAD GALLERY',
    'CALIBRATING AUDIO_SYNTH & WEBGL_RENDERER...',
    'STATUS: LINK START CONFIRMED // WELCOME TO FLOOR 01',
  ],
};

export const skillGroups = [
  {
    id: 'languages',
    label: 'Languages',
    level: 90,
    items: [
      'C',
      'C++',
      'Rust',
      'Python',
      'Java',
      'TypeScript',
      'JavaScript',
      'PHP',
      'Assembly (ASM)',
      'Lua',
      'HTML5',
      'CSS3',
      'YAML',
      'Config',
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    level: 86,
    items: [
      'Git',
      'GitHub',
      'Docker',
      'Neovim',
      'Zsh',
      'Google Colab',
      'Kaggle',
      'Jupyter Notebook',
      'Cloud Computing',
      'MS Office',
    ],
  },
  {
    id: 'os',
    label: 'Operating Systems',
    level: 92,
    items: ['Arch Linux', 'Ubuntu', 'Debian', 'Fedora', 'Windows', 'macOS'],
  },
  {
    id: 'core',
    label: 'Core Areas',
    level: 88,
    items: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Game Development',
      'AI/ML Integration',
      'IoT',
      'Web Development',
      'Computer Networks',
      'Cybersecurity',
    ],
  },
  {
    id: 'soft',
    label: 'Soft Skills',
    level: 91,
    items: [
      'Communication & Negotiation',
      'Customer Service',
      'Time Management',
      'Teamwork & Collaboration',
      'Adaptability & Quick Learning',
      'Self-Directed Learning',
      'Problem-Solving & Analytical Thinking',
      'Attention to Detail',
      'AI Forward Mindset',
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    degree: 'B.Tech, Computer Science & Engineering (IoT)',
    institution: 'University of Mumbai',
    period: 'Present',
    note: 'Currently in Third Year (T.E.) — Cybersecurity, Blockchain & IoT specialization',
  },
  {
    degree: 'MSc-IT',
    institution: 'Information Technology Program',
    period: 'Completed',
    note: 'Cleared with good remarks',
  },
  {
    degree: 'Higher Secondary Certificate (12th) – Science (PCMB)',
    institution: 'Qualified: JEE, NEET, and MHT-CET (PCM & PCB)',
    period: 'Completed',
  },
];

export const certifications: string[] = [
  'Assembly Language Programming (ASM) – Certification',
  'Python Programming – Certification',
];

export const workExperience: ExperienceItem[] = [
  {
    role: 'Counter Staff (Part-time)',
    org: 'The Cake World',
    period: '2025',
    bullets: [
      'Handle customer orders and billing accurately in a fast-paced retail environment.',
      'Delivered friendly, efficient customer service while balancing work with full-time engineering studies.',
    ],
  },
  {
    role: 'Sales Manager',
    org: 'Dress Code',
    period: '2022 – 2024',
    bullets: [
      'Communicated with clients, negotiated deals, and handled follow-ups to drive business growth.',
      'Coordinated with the team to meet sales targets, building strong leadership and collaboration skills.',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'terminal-fps',
    floor: 'FLOOR 01',
    title: 'Terminal-Based 2D FPS Game',
    subtitle: 'Low-Level Real-Time ASCII Engine in C',
    category: 'Systems & Game Dev',
    status: 'CLEARED',
    accent: '#22d3ee',
    summary:
      'A real-time 2D first-person shooter engineered entirely in C that renders directly inside a terminal window with zero external game engines.',
    highlights: [
      'Designed and developed a real-time 2D first-person shooter in C that runs entirely in the terminal.',
      'Implemented the game loop, keyboard input handling, and text-based rendering using low-level programming concepts.',
    ],
    tags: ['C', 'Terminal Rendering', 'Game Loop', 'Raw Input', 'Low-Level'],
    codePreview: [
      'while (game_running) {',
      '  poll_raw_keyboard(&player);',
      '  cast_rays_2d(map, player, frame_buf);',
      '  flush_terminal_ascii(frame_buf);',
      '}',
    ],
  },
  {
    id: 'local-ai-system',
    floor: 'FLOOR 02',
    title: 'Local AI Integration System',
    subtitle: 'Automated Linux Workflow & Model Orchestration',
    category: 'AI Automation & Linux',
    status: 'ACTIVE',
    accent: '#34d399',
    summary:
      'A unified local AI integration layer connecting models and productivity scripts directly into a daily-driver Linux developer setup.',
    highlights: [
      'Integrated AI tools and models across a personal laptop environment to automate everyday tasks and boost productivity.',
      'Configured and managed the development environment using Zsh, Neovim, Docker, and Git.',
    ],
    tags: ['Python', 'AI Tools', 'Linux', 'Zsh', 'Neovim', 'Docker', 'Git'],
    codePreview: [
      'def dispatch_local_task(prompt: str):',
      '  ctx = collect_shell_context(zsh_env)',
      '  result = local_model.infer(prompt, ctx)',
      '  return apply_workflow_action(result)',
    ],
  },
  {
    id: 'network-firewall',
    floor: 'FLOOR 03',
    title: 'Network Firewall',
    subtitle: 'Rule-Based Packet Inspection & Access Control in C',
    category: 'Cybersecurity & Networks',
    status: 'IN DEVELOPMENT',
    accent: '#f59e0b',
    summary:
      'A low-level C network firewall designed to inspect live traffic, evaluate rule tables, and block unauthorized connections.',
    highlights: [
      'Developing a network firewall in C to monitor and filter network traffic based on predefined security rules.',
      'Implemented packet filtering and access control mechanisms to identify and restrict unauthorized network communication.',
      'Explored core networking concepts, traffic inspection, and firewall-based security techniques.',
    ],
    tags: ['C', 'Computer Networks', 'Cybersecurity', 'Packet Filtering', 'ACL'],
    codePreview: [
      'verdict_t inspect_packet(const pkt_hdr_t *hdr) {',
      '  if (!match_acl_rule(hdr->src_ip, hdr->dst_port))',
      '    return PKT_DROP;',
      '  return PKT_ALLOW;',
      '}',
    ],
  },
  {
    id: 'asl-translator',
    floor: 'FLOOR 04',
    title: 'ASL Recognition & Translation',
    subtitle: 'Real-Time Gesture-to-Text & Speech AI Pipeline',
    category: 'AI / ML & Accessibility',
    status: 'CLEARED',
    accent: '#38bdf8',
    summary:
      'An AI-powered accessibility pipeline that recognizes American Sign Language gestures in real time and outputs readable text plus synthesized speech.',
    highlights: [
      'Developed an AI-powered system to recognize and interpret American Sign Language (ASL) gestures and translate them into readable text.',
      'Implemented text-to-speech functionality to convert recognized signs into audio output, enabling more accessible communication.',
      'Integrated real-time gesture recognition with text and audio output to help bridge communication gaps between sign language users and non-signers.',
    ],
    tags: ['Python', 'AI/ML', 'Gesture Recognition', 'Text-to-Speech', 'Accessibility'],
    codePreview: [
      'gesture = model.predict(hand_landmarks)',
      'text = asl_decoder.translate(gesture)',
      'tts_engine.speak_async(text)',
      'hud.render_caption(text)',
    ],
  },
];
