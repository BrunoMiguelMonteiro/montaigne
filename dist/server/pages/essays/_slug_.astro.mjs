/* empty css                                    */
import { f as createComponent, j as renderComponent, r as renderTemplate, i as createAstro, m as maybeRenderHead } from '../../chunks/astro/server_Bw13CK3L.mjs';
import 'kleur/colors';
import { g as getEntry } from '../../chunks/_astro_content_DwPx4ouD.mjs';
import { $ as $$BaseLayout } from '../../chunks/BaseLayout_TbL1Qkvn.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const prerender = false;
const $$slug = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { slug } = Astro2.params;
  if (!slug) return Astro2.redirect("/404");
  const entry = await getEntry("essays", slug);
  if (!entry) return Astro2.redirect("/404");
  const { Content } = await entry.render();
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": `Montaigne - ${entry.data.title}` }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<article class="essay-content animate-in fade-in duration-1000"> <header class="mb-32"> ${entry.data.chapter && renderTemplate`<span class="meta text-[9px] uppercase tracking-[0.4em] font-medium font-sans opacity-30 mb-6 block">${entry.data.chapter}</span>`} <h1>${entry.data.title}</h1> </header> <section class="prose"> ${renderComponent($$result2, "Content", Content, {})} </section> </article> ` })}`;
}, "/Users/bruno/Documents/Montaigne/src/pages/essays/[slug].astro", void 0);

const $$file = "/Users/bruno/Documents/Montaigne/src/pages/essays/[slug].astro";
const $$url = "/essays/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$slug,
	file: $$file,
	prerender,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
