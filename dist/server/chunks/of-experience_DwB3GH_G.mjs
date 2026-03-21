import { f as createComponent, m as maybeRenderHead, u as unescapeHTML, r as renderTemplate } from './astro/server_Bw13CK3L.mjs';
import 'kleur/colors';
import 'clsx';

const html = "<p>There is no desire more natural than the desire for knowledge. We try all the ways that can lead us to it. When reason fails us, we use experience, which is a weaker and less dignified means. But truth is so great a thing that we must not disdain any medium that will lead us to it.</p>\n<p>Reason has so many forms that we know not which to take; experience has no fewer. The inference we try to draw from the resemblance of events is unsure, because they are always dissimilar: there is no quality so universal in this aspect of things as diversity and variety.</p>\n<blockquote>\n<p>“Never did two men judge alike about the same thing, and it is impossible to find two opinions exactly similar, not only in different men, but in the same man at different times.”</p>\n</blockquote>\n<p>Nature has committed herself to make nothing separate that is not different. Therefore, the more we enlarge our experience, the more we realize the boundlessness of the unknown. We are born to inquire after truth; it belongs to a greater power to possess it.</p>\n<p>I study myself more than any other subject. That is my metaphysics, that is my physics. In this universe of things, I find nothing so frail, so subject to change, as my own body and mind, yet I must live with both until the end. To know how to enjoy our being rightfully is an absolute and almost divine perfection. We seek other conditions because we do not understand the use of our own, and go outside of ourselves because we do not know what it is like inside.</p>";

				const frontmatter = {"title":"Of Experience","date":"1588-01-01T00:00:00.000Z","chapter":"Book III · Chapter XIII","description":"An exploration of human experience, the limits of reason, and finding joy in the simple act of living.","theme":"Philosophy"};
				const file = "/Users/bruno/Documents/Montaigne/src/content/essays/of-experience.md";
				const url = undefined;
				function rawContent() {
					return "\nThere is no desire more natural than the desire for knowledge. We try all the ways that can lead us to it. When reason fails us, we use experience, which is a weaker and less dignified means. But truth is so great a thing that we must not disdain any medium that will lead us to it.\n\nReason has so many forms that we know not which to take; experience has no fewer. The inference we try to draw from the resemblance of events is unsure, because they are always dissimilar: there is no quality so universal in this aspect of things as diversity and variety.\n\n> \"Never did two men judge alike about the same thing, and it is impossible to find two opinions exactly similar, not only in different men, but in the same man at different times.\"\n\nNature has committed herself to make nothing separate that is not different. Therefore, the more we enlarge our experience, the more we realize the boundlessness of the unknown. We are born to inquire after truth; it belongs to a greater power to possess it. \n\nI study myself more than any other subject. That is my metaphysics, that is my physics. In this universe of things, I find nothing so frail, so subject to change, as my own body and mind, yet I must live with both until the end. To know how to enjoy our being rightfully is an absolute and almost divine perfection. We seek other conditions because we do not understand the use of our own, and go outside of ourselves because we do not know what it is like inside. \n";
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
