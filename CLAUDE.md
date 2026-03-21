# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
npm run dev        # Dev server em localhost:4321
npm run build      # Build SSR para produção (output em dist/)
npm run preview    # Preview da build de produção
node test-toggle.mjs  # Teste Puppeteer do theme toggle
```

## Arquitetura

**Astro 4.5 com SSR** — output `server` + `@astrojs/node` (standalone). Não é um site estático: o servidor Node corre em produção.

**Conteúdo via Content Collections** (`src/content/essays/*.md`)
Schema: `title` (string), `date` (Date), `chapter` (string, opcional), `theme` (string, opcional), `description` (string, opcional).
Para adicionar ensaios, basta criar um novo `.md` com frontmatter válido.

**Páginas e rendering:**
- `src/pages/index.astro` — seleciona ensaio aleatório no servidor; usa `prerender: false` e headers `Cache-Control: no-store` para evitar cache
- `src/pages/essays/[slug].astro` — também `prerender: false`, renderiza ensaio por slug
- Restantes páginas são estáticas (compiladas em build time)

**Design system (Tailwind):**
- Dark mode via classe `.dark` no `<html>` (persiste em `localStorage`)
- Fontes: Crimson Pro (corpo), Spectral (títulos/display), Montserrat (UI/labels)
- Paleta light: `paper` (#fcfaf7) / `ink` (#1a1a1a); dark: `midnight` (#0f1115) / `ivory` (#FBF9F7)
- Grain overlay SVG aplicado via `BaseLayout.astro` para textura sutil

**Interatividade client-side** (tudo em `BaseLayout.astro`):
- Theme toggle: botão fixo top-right, alterna classe `dark` no `<html>`
- Search overlay: abre com Cmd/Ctrl+K ou clique no ícone; fecha com ESC
- Animações reveal: CSS staggered com `--delay` como CSS variable inline

## Filosofia do projeto

Homenagem a Michel de Montaigne com foco em descoberta serendipitosa. O texto é baseado em traduções de domínio público (Hazlitt/Cotton) modernizadas — mantém a voz autêntica mas atualiza ortografia e simplifica construções arcaicas. Estética minimalista: sem ornamentação, tipografia como elemento central.
