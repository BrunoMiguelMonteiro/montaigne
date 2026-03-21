# Montaigne - Project Plan

## 1. Objective
A minimalist web project serving as a homage to Michel de Montaigne. The core experience focuses on "Immersive Reading" of his *Essais*, delivering serendipitous discovery through randomized essays/excerpts. The design philosophy is deeply inspired by the stark, utilitarian minimalism of the "Vesper" project.

## 2. Tech Stack
- **Framework:** Astro (perfect for content-heavy, static-first sites, zero-JS by default).
- **Styling:** Tailwind CSS.
- **Data Layer:** Astro Content Collections using Markdown (`.md`) files with Frontmatter.

## 3. Content Strategy
- **Source:** Public domain translations (e.g., Hazlitt's revision of Cotton).
- **Approach:** "AI-Modernized". The text will retain its authentic voice but will be gently modernized (spelling, breaking up overly complex archaic sentences) to ensure readability for the modern user.
- **Length:** Substantial, coherent sections (5-10 paragraphs minimum) rather than short 1-3 paragraph snippets.

## 4. Design & UI
- **Aesthetic:** Stark Minimalist / Utilitarian (High contrast, impeccable typography, absence of unnecessary ornamentation).
- **Navigation:** Visual Minimal Menu. Simple text links for core actions (Random, Themes, Search).

## 5. Core Features
1. **Random Discovery:** A core flow that serves a random excerpt/essay to emulate Montaigne's ramblings.
2. **Thematic Index:** Browsing essays by tags/themes.
3. **Immersive Reading View:** Distraction-free layout.
4. **Automated AI Pipeline:** A dedicated script within the repository to automatically process new public domain raw texts via an LLM API (modernize, tag, output as .md with frontmatter).

## 6. Implementation Phases
- **Phase 1: Foundation & Pipeline** 
  - Initialize Astro project.
  - Build the AI processing script.
- **Phase 2: Core UX & Design**
  - Implement the "Immersive Reading" layout and typography.
  - Implement the "Random" loading functionality.
- **Phase 3: Taxonomy & Polish**
  - Build the Thematic Index.
  - Final UI polish and deployment preparation.