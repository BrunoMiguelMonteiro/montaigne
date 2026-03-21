# Navigation Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir a nav única de rodapé por uma estrutura híbrida: bottom nav em mobile (<768px) e top bar em desktop (≥768px), mantendo a estética minimalista existente.

**Architecture:** Todas as alterações ficam em `src/layouts/BaseLayout.astro`. O `<nav>` existente é substituído por dois elementos com visibilidade condicionada via Tailwind (`md:hidden` / `hidden md:block`). O script JS é refatorado para usar `querySelectorAll` com classes em vez de `getElementById`, suportando dois elementos de cada tipo no DOM.

**Tech Stack:** Astro 4.5, Tailwind CSS (dark mode via `.dark` class), JS inline (`is:inline`), CSS global (`is:global`)

**Spec:** `docs/superpowers/specs/2026-03-21-navigation-redesign.md`

---

## Antes de começar — backup e ponto de reversão

- [ ] **Criar backup do ficheiro original**

```bash
cp src/layouts/BaseLayout.astro src/layouts/BaseLayout.astro.bak
```

Para reverter completamente em qualquer altura:
```bash
cp src/layouts/BaseLayout.astro.bak src/layouts/BaseLayout.astro
```

Se o projeto tiver git inicializado, cada task tem um commit dedicado — basta fazer `git revert <hash>` ou `git checkout <hash> -- src/layouts/BaseLayout.astro` para voltar a qualquer estado intermédio.

---

## Ficheiros modificados

| Ficheiro | Tipo | Alterações |
|---|---|---|
| `src/layouts/BaseLayout.astro` | Modify | Nav, JS, CSS, body, gradient, toggle |

---

## Task 1: Refatorar JS — substituir `getElementById` por classes

**Contexto:** O script usa `getElementById('theme-toggle')` e `getElementById('search-trigger')`. Com dois elementos de cada no DOM (mobile + desktop), o segundo nunca recebe o event listener. Refatorar para `querySelectorAll` com classes.

**Files:**
- Modify: `src/layouts/BaseLayout.astro:99-251`

- [ ] **Step 1: Adicionar classe ao botão de theme toggle existente (linha 57)**

Localizar:
```html
<button id="theme-toggle" class="fixed top-8 right-8 z-[110] cursor-pointer p-4 group flex items-center justify-center pointer-events-auto">
```

Substituir por:
```html
<button id="theme-toggle" class="theme-toggle-btn fixed top-8 right-8 z-[110] cursor-pointer p-4 group flex items-center justify-center pointer-events-auto">
```

- [ ] **Step 2: Adicionar classe ao botão de search no `<nav>` existente (linha 93)**

Localizar:
```html
<button id="search-trigger" class="nav-link cursor-pointer">Search</button>
```

Substituir por:
```html
<button id="search-trigger" class="search-trigger-btn nav-link cursor-pointer">Search</button>
```

*(Este elemento vai ser substituído na Task 3, mas a classe é adicionada agora para manter o script a funcionar durante a transição.)*

- [ ] **Step 3: Refatorar os event listeners no script (linhas 101–116 e 118–223)**

Localizar bloco do theme toggle (linhas 101–116):
```js
const themeToggle = document.getElementById('theme-toggle');
// ...
if (themeToggle) {
    themeToggle.addEventListener('click', handleToggleClick);
}
```

Substituir por:
```js
document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
    btn.addEventListener('click', handleToggleClick);
});
```

Localizar bloco do search trigger (linhas 119 + 218–223):
```js
const searchTrigger = document.getElementById('search-trigger');
// ...
if (searchTrigger) {
    searchTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        openSearch();
    });
}
```

Substituir por:
```js
document.querySelectorAll('.search-trigger-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        openSearch();
    });
});
```

- [ ] **Step 4: Verificar no browser — dev server**

```bash
npm run dev
```

Abrir `http://localhost:4321`. Verificar:
- Theme toggle ainda funciona (clique alterna dark/light)
- Search ainda abre ao clicar "Search" na nav

- [ ] **Step 5: Commit**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "refactor: use querySelectorAll for toggle/search — supports multiple triggers"
```

---

## Task 2: Atualizar `.nav-link` CSS — easing consistente

**Contexto:** A regra `.nav-link` usa `ease-out`. O resto do site usa `--ease-out-expo`. Alinhar.

**Files:**
- Modify: `src/layouts/BaseLayout.astro:288-291`

- [ ] **Step 1: Atualizar a regra `.nav-link`**

Localizar (linha 288–291):
```css
.nav-link {
    font-family: 'Montserrat', sans-serif;
    @apply text-ink-muted hover:text-ink dark:text-ivory-muted dark:hover:text-ivory text-[9px] uppercase tracking-[0.3em] font-medium transition-all duration-500 ease-out hover:tracking-[0.4em];
}
```

Substituir por:
```css
.nav-link {
    font-family: 'Montserrat', sans-serif;
    @apply text-ink-muted hover:text-ink dark:text-ivory-muted dark:hover:text-ivory text-[9px] uppercase tracking-[0.3em] font-medium transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] hover:tracking-[0.4em];
}
```

- [ ] **Step 2: Verificar no browser**

```bash
npm run dev
```

Hover nos links da nav — a transição de letter-spacing deve ser subtilmente mais suave (curva exponencial vs linear).

- [ ] **Step 3: Commit**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "style: align nav-link easing with site-wide ease-out-expo"
```

---

## Task 3: Substituir o `<nav>` — mobile bottom nav

**Contexto:** O `<nav>` atual (linha 91–97) é removido e substituído por dois elementos. Esta task cria o mobile bottom nav. O gradient e o toggle também recebem `md:hidden`.

**Files:**
- Modify: `src/layouts/BaseLayout.astro:57, 89, 91–97`

- [ ] **Step 1: Adicionar `md:hidden` ao theme toggle button (linha 57)**

Localizar:
```html
<button id="theme-toggle" class="theme-toggle-btn fixed top-8 right-8 z-[110] cursor-pointer p-4 group flex items-center justify-center pointer-events-auto">
```

Substituir por:
```html
<button id="theme-toggle" class="theme-toggle-btn md:hidden fixed top-8 right-8 z-[110] cursor-pointer p-4 group flex items-center justify-center pointer-events-auto">
```

- [ ] **Step 2: Adicionar `md:hidden` ao bottom fade gradient (linha 89)**

Localizar:
```html
<div class="fixed bottom-0 left-0 w-full h-48 bg-gradient-to-t from-paper via-paper/80 dark:from-midnight dark:via-midnight/80 to-transparent pointer-events-none z-[60]"></div>
```

Substituir por:
```html
<div class="md:hidden fixed bottom-0 left-0 w-full h-48 bg-gradient-to-t from-paper via-paper/80 dark:from-midnight dark:via-midnight/80 to-transparent pointer-events-none z-[60]"></div>
```

- [ ] **Step 3: Substituir o `<nav>` por mobile bottom nav**

Localizar (linhas 91–97):
```html
<nav class="fixed bottom-0 left-0 w-full p-12 flex justify-center space-x-12 md:space-x-16 z-[70]">
    <a href="/essays" class="nav-link">Essays</a>
    <button id="search-trigger" class="search-trigger-btn nav-link cursor-pointer">Search</button>
    <a href="/themes" class="nav-link">Themes</a>
    <a href="/" class="nav-link">Random</a>
    <a href="/about" class="nav-link">About</a>
</nav>
```

Substituir por:
```html
<!-- Mobile: bottom nav (<768px) -->
<nav class="md:hidden fixed bottom-0 left-0 w-full z-[70] bg-paper dark:bg-midnight border-t border-[#eeebe6] dark:border-[#1e2128]">
    <div class="flex justify-between items-center px-[14px] pt-[12px] pb-[calc(14px+env(safe-area-inset-bottom))]">
        <a href="/essays" class="nav-link">Essays</a>
        <a href="/themes" class="nav-link">Themes</a>
        <a href="/" class="nav-link">Random</a>
        <a href="/about" class="nav-link">About</a>
        <button class="search-trigger-btn nav-link cursor-pointer" aria-label="Search">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
        </button>
    </div>
</nav>
```

- [ ] **Step 4: Verificar no browser em viewport mobile**

```bash
npm run dev
```

No browser, abrir DevTools → toggle device toolbar → iPhone 14 (390px).

Verificar:
- Bottom nav visível com border-top
- 4 links de texto + ícone de lupa
- Sem linha no topo da página
- Theme toggle flutuante visível top-right
- Bottom fade gradient visível
- Clicar ⌕ abre o search overlay

Em viewport desktop (≥768px):
- Bottom nav oculta
- Theme toggle flutuante oculto
- Bottom fade gradient oculto

- [ ] **Step 5: Commit**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "feat: add mobile bottom nav — hides on md+, no top separator"
```

---

## Task 4: Adicionar top bar em desktop

**Contexto:** Adicionar o segundo `<nav>` para desktop (`hidden md:block`), com todos os links + search icon + theme toggle integrado.

**Files:**
- Modify: `src/layouts/BaseLayout.astro` — inserir após o mobile `<nav>`

- [ ] **Step 1: Inserir desktop top bar após o mobile nav**

Após o bloco `<!-- Mobile: bottom nav -->`, inserir:

```html
<!-- Desktop: top bar (≥768px) -->
<nav class="hidden md:block fixed top-0 left-0 w-full z-[70] bg-paper dark:bg-midnight border-b border-[#eeebe6] dark:border-[#1e2128]">
    <div class="mx-auto max-w-2xl px-8 py-[11px] flex justify-between items-center">
        <a href="/essays" class="nav-link">Essays</a>
        <a href="/themes" class="nav-link">Themes</a>
        <a href="/" class="nav-link">Random</a>
        <a href="/about" class="nav-link">About</a>
        <div class="flex items-center gap-5">
            <button class="search-trigger-btn nav-link cursor-pointer" aria-label="Search">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
            </button>
            <!-- Toggle: replicar markup exato do botão mobile (linha 57 do BaseLayout) — é um div, não um SVG -->
            <button class="theme-toggle-btn cursor-pointer group flex items-center justify-center" aria-label="Toggle theme">
                <span class="sr-only">Toggle Theme</span>
                <div class="w-4 h-4 rounded-full border border-ink-muted dark:border-ivory-muted group-hover:border-ink dark:group-hover:border-ivory transition-colors duration-500 overflow-hidden relative flex">
                    <div class="absolute inset-0 bg-ink dark:bg-ivory w-1/2 hidden dark:block"></div>
                </div>
            </button>
        </div>
    </div>
</nav>
```

- [ ] **Step 2: Verificar no browser em viewport desktop**

```bash
npm run dev
```

Viewport ≥768px. Verificar:
- Top bar visível com border-bottom
- 4 links de texto alinhados à esquerda + search icon + toggle à direita
- Toggle desktop funciona (alterna dark/light)
- Search icon abre overlay
- Cmd+K abre overlay
- Mobile nav oculta em desktop

Alternar dark mode — verificar cores da top bar em ambos os modos.

- [ ] **Step 3: Commit**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "feat: add desktop top bar with search icon and integrated toggle"
```

---

## Task 5: Compensar a top bar fixa no body

**Contexto:** A top bar é `fixed`, por isso não ocupa espaço no flow. O conteúdo começa no topo da viewport e fica tapado pela nav. Adicionar `md:pt-[40px]` ao `<body>` para deslocar tudo 40px em desktop.

**Files:**
- Modify: `src/layouts/BaseLayout.astro:52`

- [ ] **Step 1: Adicionar `md:pt-[40px]` ao `<body>`**

Localizar (linha 52):
```html
<body class="bg-paper text-ink dark:bg-midnight dark:text-ivory min-h-screen flex flex-col items-center relative overflow-x-hidden transition-colors duration-1000">
```

Substituir por:
```html
<body class="bg-paper text-ink dark:bg-midnight dark:text-ivory min-h-screen flex flex-col items-center relative overflow-x-hidden transition-colors duration-1000 md:pt-[40px]">
```

- [ ] **Step 2: Verificar scroll em desktop**

```bash
npm run dev
```

Abrir `/essays/` (uma página com conteúdo longo). Verificar:
- O título do ensaio não fica tapado pela top bar ao carregar
- Ao fazer scroll, o conteúdo desliza por baixo da top bar (background opaco, sem transparência)
- Em mobile, o conteúdo não tem padding-top extra

- [ ] **Step 3: Verificar todas as páginas**

Testar: `/` · `/essays` · `/essays/[slug]` · `/themes` · `/themes/[theme]` · `/about`

Todas devem ter o conteúdo visível sem sobreposição da nav em ambos os viewports.

- [ ] **Step 4: Commit**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "fix: offset body by 40px on desktop to clear fixed top bar"
```

---

## Task 6: Build final e verificação completa

- [ ] **Step 1: Build de produção**

```bash
npm run build
```

Esperado: sem erros. Se houver erros de TypeScript ou de Astro, corrigir antes de continuar.

- [ ] **Step 2: Preview da build**

```bash
npm run preview
```

Repetir verificação em mobile e desktop com a build de produção.

- [ ] **Step 3: Checklist final**

- [ ] Mobile (<768px): bottom nav com border-top, sem linha no topo
- [ ] Mobile: toggle flutuante top-right visível
- [ ] Mobile: search icon abre overlay
- [ ] Mobile: iOS safe area não tapa links (testar em Safari ou DevTools iPhone)
- [ ] Desktop (≥768px): top bar com border-bottom
- [ ] Desktop: toggle flutuante oculto
- [ ] Desktop: toggle integrado na top bar funciona
- [ ] Desktop: search icon + Cmd/Ctrl+K abrem overlay
- [ ] Dark mode: cores corretas em ambos os breakpoints e modos
- [ ] Scroll desktop: top bar opaca, texto não transparece
- [ ] Build sem erros

- [ ] **Step 4: Commit final**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "feat: responsive nav — bottom nav mobile, top bar desktop"
```
