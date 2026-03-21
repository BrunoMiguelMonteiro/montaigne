import { f as createComponent, r as renderTemplate, p as renderSlot, q as renderHead, h as addAttribute, i as createAstro } from './astro/server_Bw13CK3L.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                         */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  const { title } = Astro2.props;
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="generator"', "><title>", `</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Montserrat:wght@300;400;500&family=Spectral:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap" rel="stylesheet"><!-- Prevent FOUC --><script>
			const theme = (() => {
				if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
					return localStorage.getItem('theme');
				}
				if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
					return 'dark';
				}
				return 'light';
			})();

			if (theme === 'light') {
				document.documentElement.classList.remove('dark');
			} else {
				document.documentElement.classList.add('dark');
			}
			window.localStorage.setItem('theme', theme);
		<\/script>`, `</head> <body class="bg-paper text-ink dark:bg-midnight dark:text-ivory min-h-screen flex flex-col items-center relative overflow-x-hidden transition-colors duration-1000"> <!-- Subtle Grain Overlay --> <div class="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div> <!-- Theme Toggle Button --> <button id="theme-toggle" class="fixed top-8 right-8 z-[110] cursor-pointer p-4 group flex items-center justify-center pointer-events-auto"> <span class="sr-only">Toggle Theme</span> <div class="w-4 h-4 rounded-full border border-ink-muted dark:border-ivory-muted group-hover:border-ink dark:group-hover:border-ivory transition-colors duration-500 overflow-hidden relative flex"> <div class="absolute inset-0 bg-ink dark:bg-ivory w-1/2 hidden dark:block"></div> </div> </button> <!-- Search Overlay (The Ghost Layer) --> <div id="search-overlay" class="fixed inset-0 z-[80] bg-paper/95 dark:bg-midnight/95 backdrop-blur-sm opacity-0 pointer-events-none transition-all duration-700 ease-out-expo flex flex-col items-center justify-center"> <div class="w-full max-w-3xl px-8 transform translate-y-4 transition-transform duration-700 ease-out-expo" id="search-container"> <input type="text" id="search-input" placeholder="Search for a thought..." class="w-full bg-transparent text-center font-display text-4xl md:text-6xl outline-none placeholder:text-ink-faint/30 dark:placeholder:text-ivory-faint/30 text-ink dark:text-ivory"> <div class="mt-12 flex flex-col items-center space-y-4 text-ink-faint dark:text-ivory-faint"> <div class="h-12 w-[1px] bg-ink-faint dark:bg-ivory-faint"></div> <p class="text-[9px] font-sans tracking-[0.5em] uppercase">Press ESC to close</p> </div> </div> </div> <main class="w-full max-w-2xl px-8 py-24 md:py-48 z-10 relative selection:bg-ink selection:text-paper dark:selection:bg-ivory dark:selection:text-midnight"> `, ` </main> <!-- Bottom Fade Gradient --> <div class="fixed bottom-0 left-0 w-full h-48 bg-gradient-to-t from-paper via-paper/80 dark:from-midnight dark:via-midnight/80 to-transparent pointer-events-none z-[60]"></div> <nav class="fixed bottom-0 left-0 w-full p-12 flex justify-center space-x-12 md:space-x-16 z-[70]"> <a href="/essays" class="nav-link">Essays</a> <button id="search-trigger" class="nav-link cursor-pointer">Search</button> <a href="/themes" class="nav-link">Themes</a> <a href="/" class="nav-link">Random</a> <a href="/about" class="nav-link">About</a> </nav> <script>
			// Theme Toggle Logic
			const themeToggle = document.getElementById('theme-toggle');

			const handleToggleClick = () => {
				const html = document.documentElement;
				const body = document.body;
				
				html.classList.toggle('dark');
				body.classList.toggle('dark');

				const isDark = html.classList.contains('dark');
				localStorage.setItem('theme', isDark ? 'dark' : 'light');
			};

			if (themeToggle) {
				themeToggle.addEventListener('click', handleToggleClick);
			}

			// Search Overlay Logic
			const searchTrigger = document.getElementById('search-trigger');
			const searchOverlay = document.getElementById('search-overlay');
			const searchContainer = document.getElementById('search-container');
			const searchInput = document.getElementById('search-input');

			function openSearch() {
				searchOverlay?.classList.remove('opacity-0', 'pointer-events-none');
				searchContainer?.classList.remove('translate-y-4');
				searchInput?.focus();
			}

			function closeSearch() {
				searchOverlay?.classList.add('opacity-0', 'pointer-events-none');
				searchContainer?.classList.add('translate-y-4');
			}

			if (searchTrigger) {
				searchTrigger.addEventListener('click', (e) => {
					e.preventDefault();
					openSearch();
				});
			}

			document.addEventListener('keydown', (e) => {
				if (e.key === 'Escape') closeSearch();
				if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
					e.preventDefault();
					openSearch();
				}
			});

			if (searchOverlay) {
				searchOverlay.addEventListener('click', (e) => {
					if (e.target === searchOverlay) closeSearch();
				});
			}
		<\/script> </body> </html> `])), addAttribute(Astro2.generator, "content"), title, renderHead(), renderSlot($$result, $$slots["default"]));
}, "/Users/bruno/Documents/Montaigne/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout as $ };
