# Spec: Redesign da Navegação Global

**Data:** 2026-03-21
**Estado:** Aprovado

---

## Contexto

O site Montaigne tem atualmente uma nav global com 5 links fixados no rodapé (`Essays · Search · Themes · Random · About`), idêntica em todos os ecrãs. Em mobile, os links estão separados por `space-x-12` e têm apenas `9px` de texto, resultando numa barra comprimida com alvos de toque insuficientes. O theme toggle flutua no canto superior direito.

O objetivo é manter a estética editorial minimalista enquanto se melhora a usabilidade em mobile e se introduz hierarquia visual entre breakpoints.

---

## Decisões de Design

### Estrutura responsiva (híbrida)

| Breakpoint | Layout | Posição |
|---|---|---|
| `< 768px` (mobile) | Bottom nav fixo | Rodapé |
| `≥ 768px` (desktop/tablet) | Top bar fixa | Topo |

### Mobile — Bottom Nav

- **Links (ordem):** Essays · Themes · Random · About · ⌕ (Search passa para o fim como ícone SVG)
- **Separador:** `border-top` na cor `#eeebe6` (light) / `#1e2128` (dark). Sem qualquer linha no topo da página.
- **Theme toggle:** botão flutuante existente mantém-se com `md:hidden` adicionado
- **Padding:** `pt-[12px] px-[14px] pb-[calc(14px+env(safe-area-inset-bottom))]` — valores explícitos, sem shorthand ambíguo. Garante afastamento da home indicator iOS.
- **Layout interno:** `flex justify-between items-center`
- **Background:** `bg-paper dark:bg-midnight` — sólido, opaco

### Desktop — Top Bar

- **Links (ordem):** Essays · Themes · Random · About · ⌕ · ◐ (search icon e toggle agrupados à direita)
- **Separador:** `border-bottom` full-bleed (largura total do viewport) na cor `#eeebe6` (light) / `#1e2128` (dark)
- **Conteúdo interno:** `mx-auto max-w-2xl px-8 flex justify-between items-center` — alinhado com o conteúdo das páginas
- **Posição:** `fixed top-0 left-0 w-full z-[70]`
- **Padding vertical:** `py-[11px]` → altura total ~40px
- **Background:** `bg-paper dark:bg-midnight` — sólido, opaco (sem blur). Evita que o texto de scroll seja visível através da barra.
- **Theme toggle:** reutiliza o mesmo SVG do botão mobile (não o caracter Unicode `◐`). O botão flutuante existente recebe `md:hidden`.

### Estilo partilhado (mobile + desktop)

- Fonte: `font-[Montserrat] text-[9px] uppercase tracking-[0.3em]`
- Hover: `hover:tracking-[0.4em]` (mantém efeito existente)
- Cor idle: `text-ink-muted dark:text-ivory-muted`
- Cor hover: `text-ink dark:text-ivory`
- Transição: `transition-all duration-500 [transition-timing-function:var(--ease-out-expo)]` — usa a custom property já definida no CSS global, sem necessidade de alterar `tailwind.config.mjs`
- Search: SVG lupa inline (`viewBox="0 0 24 24"`, `stroke-width: 1.8`), sem fundo ou borda circular. `aria-label="Search"` para acessibilidade.

---

## Ficheiros a modificar

Apenas `src/layouts/BaseLayout.astro`.

### 1. Substituir o `<nav>` existente por dois elementos

```html
<!-- Mobile: bottom nav (< 768px) -->
<nav class="md:hidden fixed bottom-0 left-0 w-full z-[70]
            bg-paper dark:bg-midnight
            border-t border-[#eeebe6] dark:border-[#1e2128]">
  <div class="flex justify-between items-center
              pt-[12px] px-[14px] pb-[calc(14px+env(safe-area-inset-bottom))]">
    <a href="/essays" class="nav-link">Essays</a>
    <a href="/themes" class="nav-link">Themes</a>
    <a href="/" class="nav-link">Random</a>
    <a href="/about" class="nav-link">About</a>
    <button class="search-trigger-btn nav-link" aria-label="Search">
      <!-- SVG lupa -->
    </button>
  </div>
</nav>

<!-- Desktop: top bar (≥ 768px) -->
<nav class="hidden md:block fixed top-0 left-0 w-full z-[70]
            bg-paper dark:bg-midnight
            border-b border-[#eeebe6] dark:border-[#1e2128]">
  <div class="mx-auto max-w-2xl px-8 py-[11px]
              flex justify-between items-center">
    <a href="/essays" class="nav-link">Essays</a>
    <a href="/themes" class="nav-link">Themes</a>
    <a href="/" class="nav-link">Random</a>
    <a href="/about" class="nav-link">About</a>
    <div class="flex items-center gap-4">
      <button class="search-trigger-btn nav-link" aria-label="Search">
        <!-- SVG lupa -->
      </button>
      <button class="theme-toggle-btn nav-link" aria-label="Toggle theme">
        <!-- mesmo SVG do toggle existente -->
      </button>
    </div>
  </div>
</nav>
```

### 2. Theme toggle button existente

Recebe `md:hidden` — continua visível só em mobile.

### 3. Refactoring do script JS — IDs substituídos por classes

O script usa atualmente `getElementById`. Com dois elementos de cada tipo no DOM, os handlers quebram. Refactoring:

```js
// Antes:
document.getElementById('search-trigger').addEventListener('click', openSearch)
document.getElementById('theme-toggle').addEventListener('click', handleToggle)

// Depois:
document.querySelectorAll('.search-trigger-btn').forEach(btn =>
  btn.addEventListener('click', openSearch)
)
document.querySelectorAll('.theme-toggle-btn').forEach(btn =>
  btn.addEventListener('click', handleToggle)
)
```

O botão flutuante existente recebe a classe `theme-toggle-btn` (em vez de, ou para além de, `id="theme-toggle"`).

### 4. Atualizar `.nav-link` no CSS global

A regra `.nav-link` no bloco `<style is:global>` usa atualmente `ease-out`. Atualizar para:

```css
.nav-link {
  @apply ... transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] hover:tracking-[0.4em];
}
```

### 5. Deslocamento do `<body>` em desktop

Para compensar a top bar fixa sem interferir com o padding interno do `<main>` (que já usa `py-24 md:py-48`), adicionar `md:pt-[40px]` ao `<body>`, não ao `<main>`:

```html
<body class="... md:pt-[40px]">
```

Isto desloca todo o conteúdo 40px para baixo em desktop, sem alterar os valores internos de padding das páginas.

### 6. Bottom fade gradient

O gradiente fixo no rodapé é desnecessário em desktop (nav está no topo). Recebe `md:hidden`:

```html
<div class="md:hidden fixed bottom-0 left-0 w-full z-[60] ...gradient..."></div>
```

---

## Z-index map (referência)

| Elemento | z-index |
|---|---|
| Theme toggle (mobile, flutuante) | 110 |
| Grain overlay | 100 |
| Search overlay | 80 |
| Nav (mobile bottom + desktop top) | 70 |
| Bottom fade gradient (mobile) | 60 |
| `<main>` | 10 |

*Nota: o loading screen em `index.astro` usa `z-50` — é um conflito pré-existente no código, fora do âmbito deste spec.*

---

## Comportamento do Search

Sem alterações à lógica. O ícone ⌕ em ambas as navs dispara o mesmo overlay existente via `.search-trigger-btn`. Cmd/Ctrl+K continua a funcionar.

---

## Verificação

1. `npm run dev` — testar em viewport mobile (< 768px) e desktop (≥ 768px)
2. **Mobile:** bottom nav com `border-top`, sem linha no topo; toggle flutuante visível; conteúdo não tapado
3. **Desktop:** top bar visível; toggle flutuante oculto; conteúdo deslocado 40px para baixo
4. **Dark mode:** alternar e verificar cores da nav (border, texto, hover) em ambos os modos
5. **Search:** clicar ⌕ em mobile e em desktop; Cmd/Ctrl+K em desktop — overlay abre em ambos
6. **iOS Safari:** home indicator não sobrepõe links da bottom nav
7. **Scroll desktop:** texto não é visível através do top bar durante o scroll
8. `npm run build` sem erros
