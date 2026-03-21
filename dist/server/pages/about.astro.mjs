/* empty css                                 */
import { f as createComponent, j as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_Bw13CK3L.mjs';
import 'kleur/colors';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_TbL1Qkvn.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Montaigne's Tower - About", "data-astro-cid-kh7btl4r": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<article class="flex flex-col items-center" data-astro-cid-kh7btl4r> <header class="mb-32 text-center" data-astro-cid-kh7btl4r> <span class="meta text-[9px] uppercase tracking-[0.4em] font-medium font-sans opacity-30 mb-6 block" data-astro-cid-kh7btl4r>The Project</span> <h1 data-astro-cid-kh7btl4r>Montaigne's Tower</h1> </header> <div class="prose w-full" data-astro-cid-kh7btl4r> <p class="text-2xl leading-relaxed font-light mb-16 text-center" data-astro-cid-kh7btl4r>
A minimalist retreat into the mind of the first modern man.
</p> <div class="my-20 opacity-0 translate-y-4 animate-reveal-delayed" data-astro-cid-kh7btl4r> <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Portrait_of_Michel_de_Montaigne%2C_circa_unknown.jpg/960px-Portrait_of_Michel_de_Montaigne%2C_circa_unknown.jpg" alt="Portrait of Michel de Montaigne" class="w-full max-w-md mx-auto grayscale opacity-80 mix-blend-multiply contrast-125" data-astro-cid-kh7btl4r> <span class="block text-center text-[10px] font-sans tracking-widest opacity-30 mt-6 uppercase" data-astro-cid-kh7btl4r>Portrait by unknown artist</span> </div> <p data-astro-cid-kh7btl4r>
In 1571, aged 38, Michel de Montaigne retired from public life to a tower in his château in the Dordogne. Surrounded by his library of 1,500 books, he began to write. He didn't write treatises or philosophical systems; he wrote <em data-astro-cid-kh7btl4r>essais</em>—attempts, trials, tests of his own judgment.
</p> <p data-astro-cid-kh7btl4r>
He wrote about friendship, death, thumbs, smells, cruelty, and the habits of his cat. In doing so, he invented a new literary form and became arguably the first modern consciousness on record.
</p> <h2 class="font-serif text-3xl italic mt-24 mb-12 opacity-80 text-center" data-astro-cid-kh7btl4r>Why this project?</h2> <p data-astro-cid-kh7btl4r>
The modern internet is a machine built for certainty, outrage, and absolute answers. Montaigne offers the exact opposite: the radical act of thinking slowly, admitting ignorance, and examining one's own contradictions. His personal motto was <em data-astro-cid-kh7btl4r>Que sais-je?</em> (What do I know?).
</p> <p data-astro-cid-kh7btl4r> <strong data-astro-cid-kh7btl4r>Montaigne's Tower</strong> is a digital recreation of his physical retreat. It strips away the noise of modern UI to present his thoughts in an environment of typographic silence. The essays are served randomly, encouraging serendipitous discovery rather than algorithmic feeds.
</p> <div class="my-24 h-[1px] w-24 mx-auto bg-ink/10" data-astro-cid-kh7btl4r></div> <p class="text-center text-lg italic opacity-70" data-astro-cid-kh7btl4r>
"I have never seen a greater monster or miracle than myself."
</p> </div> </article> ` })} `;
}, "/Users/bruno/Documents/Montaigne/src/pages/about.astro", void 0);

const $$file = "/Users/bruno/Documents/Montaigne/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$About,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
