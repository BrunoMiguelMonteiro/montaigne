/* empty css                                 */
import { f as createComponent, j as renderComponent, r as renderTemplate, m as maybeRenderHead, h as addAttribute } from '../chunks/astro/server_Bw13CK3L.mjs';
import 'kleur/colors';
import { a as getCollection } from '../chunks/_astro_content_DwPx4ouD.mjs';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_TbL1Qkvn.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const essays = await getCollection("essays");
  essays.sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Montaigne - Essays", "data-astro-cid-fc4hrc63": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="animate-in fade-in duration-1000" data-astro-cid-fc4hrc63> <header class="mb-32" data-astro-cid-fc4hrc63> <h1 data-astro-cid-fc4hrc63>Essays</h1> </header> <div class="space-y-20" data-astro-cid-fc4hrc63> ${essays.map((essay, index) => renderTemplate`<article class="group relative" data-astro-cid-fc4hrc63> <a${addAttribute(`/essays/${essay.slug}`, "href")} class="block no-underline" data-astro-cid-fc4hrc63> ${essay.data.chapter && renderTemplate`<span${addAttribute(`meta text-[9px] uppercase tracking-[0.4em] font-medium font-sans opacity-30 mb-3 block delay-${index * 100}`, "class")} data-astro-cid-fc4hrc63>${essay.data.chapter}</span>`} <h2${addAttribute(`text-3xl md:text-4xl font-display mb-4 text-ink dark:text-ivory group-hover:opacity-60 transition-opacity duration-500 ease-out-expo delay-${index * 100 + 50}`, "class")} data-astro-cid-fc4hrc63>${essay.data.title}</h2> ${essay.data.description && renderTemplate`<p${addAttribute(`font-serif text-lg md:text-xl text-ink-muted dark:text-ivory-muted max-w-2xl leading-relaxed delay-${index * 100 + 100}`, "class")} data-astro-cid-fc4hrc63>${essay.data.description}</p>`} </a> </article>`)} </div> </div> ` })} `;
}, "/Users/bruno/Documents/Montaigne/src/pages/essays/index.astro", void 0);

const $$file = "/Users/bruno/Documents/Montaigne/src/pages/essays/index.astro";
const $$url = "/essays";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
