import { f as createComponent, m as maybeRenderHead, u as unescapeHTML, r as renderTemplate } from './astro/server_Bw13CK3L.mjs';
import 'kleur/colors';
import 'clsx';

const html = "<p>Let us leave aside that long comparison between the solitary and the active life. As for those fine statements that we are born not for ourselves but for the public, they are but deceptive words. The ambition that is the greatest enemy of society is the ambition to be admired and approved by it.</p>\n<p>Contagion is very dangerous in crowds. You must either imitate the vicious or hate them. Both are dangerous: to imitate them because they are many, and to hate them because they are different. We must reserve a back shop all our own, entirely free, in which to establish our real liberty and our principal retreat and solitude.</p>\n<blockquote>\n<p>“A man must be able to endure himself.”</p>\n</blockquote>\n<p>In this retreat we should keep up our ordinary conversation with ourselves, and so private that no outside acquaintance or communication may find a place there. We should talk and laugh as if we had neither wife, nor children, nor possessions, nor followers, nor servants, so that when the time comes to lose them, it may be no new thing to us to do without them.</p>\n<p>We have a soul that can be turned upon itself; it can keep itself company; it has the means to attack and the means to defend, the means to receive and the means to give. We need not fear that in this solitude we shall stagnate in tedious idleness.</p>\n<p>The greatest thing in the world is to know how to belong to oneself.</p>";

				const frontmatter = {"title":"Of Solitude","date":"1580-03-05T00:00:00.000Z","chapter":"Book I · Chapter XXXIX","description":"On the necessity of retreating from the public world to cultivate one's own inner life and tranquility.","theme":"Life"};
				const file = "/Users/bruno/Documents/Montaigne/src/content/essays/of-solitude.md";
				const url = undefined;
				function rawContent() {
					return "\nLet us leave aside that long comparison between the solitary and the active life. As for those fine statements that we are born not for ourselves but for the public, they are but deceptive words. The ambition that is the greatest enemy of society is the ambition to be admired and approved by it.\n\nContagion is very dangerous in crowds. You must either imitate the vicious or hate them. Both are dangerous: to imitate them because they are many, and to hate them because they are different. We must reserve a back shop all our own, entirely free, in which to establish our real liberty and our principal retreat and solitude.\n\n> \"A man must be able to endure himself.\"\n\nIn this retreat we should keep up our ordinary conversation with ourselves, and so private that no outside acquaintance or communication may find a place there. We should talk and laugh as if we had neither wife, nor children, nor possessions, nor followers, nor servants, so that when the time comes to lose them, it may be no new thing to us to do without them. \n\nWe have a soul that can be turned upon itself; it can keep itself company; it has the means to attack and the means to defend, the means to receive and the means to give. We need not fear that in this solitude we shall stagnate in tedious idleness. \n\nThe greatest thing in the world is to know how to belong to oneself.\n";
				}
				function compiledContent() {
					return html;
				}
				function getHeadings() {
					return [];
				}

				const Content = createComponent((result, _props, slots) => {
					const { layout, ...content } = frontmatter;
					content.file = file;
					content.url = url;

					return renderTemplate`${maybeRenderHead()}${unescapeHTML(html)}`;
				});

export { Content, compiledContent, Content as default, file, frontmatter, getHeadings, rawContent, url };
