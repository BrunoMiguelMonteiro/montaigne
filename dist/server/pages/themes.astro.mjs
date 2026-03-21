/* empty css                                 */
import { f as createComponent, j as renderComponent, r as renderTemplate, m as maybeRenderHead, h as addAttribute } from '../chunks/astro/server_Bw13CK3L.mjs';
import 'kleur/colors';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_TbL1Qkvn.mjs';
/* empty css                                  */
export { renderers } from '../renderers.mjs';

const $$Themes = createComponent(($$result, $$props, $$slots) => {
  const themes = [
    "Friendship",
    "Death & Mortality",
    "Education",
    "Solitude",
    "Books & Reading",
    "The Art of Living",
    "Stoicism",
    "Vanity",
    "Experience"
  ];
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Montaigne - Index of Themes", "data-astro-cid-v7lhvfaw": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<article class="flex flex-col" data-astro-cid-v7lhvfaw> <header class="mb-32" data-astro-cid-v7lhvfaw> <span class="meta text-[9px] uppercase tracking-[0.4em] font-medium font-sans opacity-30 mb-6 block italic" data-astro-cid-v7lhvfaw>Taxonomy</span> <h1 class="!mb-0" data-astro-cid-v7lhvfaw>Index</h1> </header> <div class="flex flex-col space-y-8 w-full max-w-lg" data-astro-cid-v7lhvfaw> ${themes.map((theme, index) => renderTemplate`<a${addAttribute(`/themes/${theme.toLowerCase()}`, "href")} class="theme-link group flex items-baseline border-b border-ink/5 pb-4"${addAttribute(`animation-delay: ${index * 60}ms`, "style")} data-astro-cid-v7lhvfaw> <span class="font-sans text-[10px] tracking-widest opacity-20 mr-8 group-hover:opacity-100 transition-opacity" data-astro-cid-v7lhvfaw> ${(index + 1).toString().padStart(2, "0")} </span> <span class="font-serif text-xl md:text-2xl opacity-70 group-hover:opacity-100 transition-all duration-500 ease-out-expo" data-astro-cid-v7lhvfaw> ${theme} </span> <span class="ml-auto opacity-0 group-hover:opacity-20 transition-opacity duration-700 font-serif italic text-sm" data-astro-cid-v7lhvfaw>
View essays
</span> </a>`)} </div> <footer class="mt-40 opacity-5" data-astro-cid-v7lhvfaw> <p class="text-[9px] font-sans tracking-[0.5em] uppercase" data-astro-cid-v7lhvfaw>End of Index</p> </footer> </article> ` })} `;
}, "/Users/bruno/Documents/Montaigne/src/pages/themes.astro", void 0);

const $$file = "/Users/bruno/Documents/Montaigne/src/pages/themes.astro";
const $$url = "/themes";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Themes,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
