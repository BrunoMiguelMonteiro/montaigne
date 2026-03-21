/* empty css                                 */
import { f as createComponent, j as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_Bw13CK3L.mjs';
import 'kleur/colors';
import { a as getCollection } from '../chunks/_astro_content_DwPx4ouD.mjs';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_TbL1Qkvn.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const prerender = false;
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const essays = await getCollection("essays");
  let randomEssay = null;
  let Content = null;
  if (essays.length > 0) {
    randomEssay = essays[Math.floor(Math.random() * essays.length)];
    const rendered = await randomEssay.render();
    Content = rendered.Content;
  }
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": randomEssay ? `Montaigne - ${randomEssay.data.title}` : "Montaigne", "data-astro-cid-j7pv25f6": true }, { "default": async ($$result2) => renderTemplate(_a || (_a = __template(["  ", '<div id="loading-screen" class="fixed inset-0 z-50 flex flex-col items-center justify-center text-center bg-paper dark:bg-midnight transition-opacity duration-1000 ease-out-expo pointer-events-none" data-astro-cid-j7pv25f6> <div class="relative w-24 h-[1px] bg-ink/10 dark:bg-ivory/10 overflow-hidden mb-12" data-astro-cid-j7pv25f6> <div class="absolute inset-0 bg-ink dark:bg-ivory w-1/2 animate-shimmer" data-astro-cid-j7pv25f6></div> </div> <p class="font-serif italic text-2xl opacity-40 animate-pulse-slow" data-astro-cid-j7pv25f6>\nSeeking a thought...\n</p> </div>  <div id="essay-content" class="opacity-0 transition-opacity duration-1000 ease-out-expo pointer-events-none h-full w-full" data-astro-cid-j7pv25f6> ', " ", " </div> <script>\n		// Reveal the essay after a brief meditative pause\n		setTimeout(() => {\n			const loadingScreen = document.getElementById('loading-screen');\n			const essayContent = document.getElementById('essay-content');\n			\n			if (loadingScreen && essayContent) {\n				// Fade out the loader\n				loadingScreen.style.opacity = '0';\n				\n				// Allow the DOM to process the fade out, then reveal content\n				setTimeout(() => {\n					loadingScreen.style.display = 'none';\n					essayContent.classList.remove('opacity-0', 'pointer-events-none');\n				}, 1000); // Matches the duration-1000 class\n			}\n		}, 1800);\n	<\/script> "])), maybeRenderHead(), randomEssay && Content && renderTemplate`<article class="essay-content" data-astro-cid-j7pv25f6> <header class="mb-32" data-astro-cid-j7pv25f6> ${randomEssay.data.chapter && renderTemplate`<span class="meta text-[9px] uppercase tracking-[0.4em] font-medium font-sans opacity-30 mb-6 block" data-astro-cid-j7pv25f6>${randomEssay.data.chapter}</span>`} <h1 data-astro-cid-j7pv25f6>${randomEssay.data.title}</h1> </header> <section class="prose" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "Content", Content, { "data-astro-cid-j7pv25f6": true })} </section> </article>`, !randomEssay && renderTemplate`<div class="text-center opacity-50 mt-32" data-astro-cid-j7pv25f6>No thoughts found.</div>`) })} `;
}, "/Users/bruno/Documents/Montaigne/src/pages/index.astro", void 0);

const $$file = "/Users/bruno/Documents/Montaigne/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	prerender,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
