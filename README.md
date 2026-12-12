# AINCRAD SYSTEM PORTFOLIO — Mohammad Ali Bilal Lala

Dark Cyber-Aincrad portfolio built with **React + Vite + TypeScript + Three.js (`@react-three/fiber`) + Framer Motion + Tailwind CSS**.

## Features
- **Terminal `"LINK START"` Boot Sequence** (`src/components/LinkStartBoot.tsx`): 2.8s SAO-inspired boot animation with `SKIP [ESC]` and session memory (`sessionStorage`).
- **SAO Aincrad System HUD** (`src/components/SaoHud.tsx`): Top Player Status Bar (Level, Rank, HP/XP bars, Audio SFX toggle, Replay Boot) + left floating circular SAO dock.
- **Home, About & Contacts** (`HomeSection.tsx`, `AboutSection.tsx`, `ContactsSection.tsx`): CV-backed Player Card, interactive Skill Tree tabs, Education, Certifications, Work Experience, Copy Email/Phone, and System Message form (supports `VITE_WEB3FORMS_KEY` in `.env` with `mailto:` fallback).
- **Walkable 3D Aincrad Projects Gallery** (`AincradGallery3D.tsx`, `ProjectsSection.tsx`, `ProjectModal.tsx`):
  - **Scroll / `W`·`S` / `Up`·`Down`** to walk along the gallery corridor
  - **Drag** to look around
  - **Click a monolith** to smoothly glide up and open its SAO Quest Inspection modal
  - **3D Gallery / List View** toggle & floor jump pills (`F01`–`F04`)

## Quick Start
```bash
npm install
npm run dev
```

## Editing Portfolio Data
Update `src/data/portfolioData.ts` to customize projects, repo links, skills, or contact details.
