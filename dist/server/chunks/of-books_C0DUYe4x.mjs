import { f as createComponent, m as maybeRenderHead, u as unescapeHTML, r as renderTemplate } from './astro/server_Bw13CK3L.mjs';
import 'kleur/colors';
import 'clsx';

const html = "<p>I have no doubt that I often speak of things that are handled much better and more accurately by those who are masters of the profession. What you have here is purely an essay of my natural faculties, and not at all of my acquired ones.</p>\n<p>Whoever catches me stumbling in ignorance will not get the better of me; I would be very unwilling to be responsible to anyone else for my writings, since I am not responsible even to myself, nor am I satisfied with them.</p>\n<blockquote>\n<p>“My horse must work according to my step.” — Propertius</p>\n</blockquote>\n<p>Whoever goes in search of knowledge, let them fish for it where it is to be found; there is nothing I claim less than expertise. These are my own fancies, through which I do not pretend to discover things, but only myself.</p>\n<p>Perhaps they will be known to me one day, or have been known to me before, depending on whether fortune brought me to the places where they were explained; but I have utterly forgotten them now. And if I am a man of some reading, I am a man of no retention.</p>\n<p>Thus I guarantee nothing for certain, except my intention to show to what extent my knowledge now extends. Let no one look at the subjects, but at my fashion of treating them. Let them see, in what I borrow, whether I have known how to choose what would fit my theme. For I make others say what I cannot say so well, sometimes through weakness of my language, sometimes through weakness of my senses. I do not count my borrowings, I weigh them.</p>";

				const frontmatter = {"title":"Of Books","date":"1580-03-01T00:00:00.000Z","chapter":"Book II · Chapter X","description":"Montaigne's reflection on the nature of reading, his preferences, and the unreliability of his own memory.","theme":"Literature"};
				const file = "/Users/bruno/Documents/Montaigne/src/content/essays/of-books.md";
				const url = undefined;
				function rawContent() {
					return "\nI have no doubt that I often speak of things that are handled much better and more accurately by those who are masters of the profession. What you have here is purely an essay of my natural faculties, and not at all of my acquired ones. \n\nWhoever catches me stumbling in ignorance will not get the better of me; I would be very unwilling to be responsible to anyone else for my writings, since I am not responsible even to myself, nor am I satisfied with them.\n\n> \"My horse must work according to my step.\" — Propertius\n\nWhoever goes in search of knowledge, let them fish for it where it is to be found; there is nothing I claim less than expertise. These are my own fancies, through which I do not pretend to discover things, but only myself. \n\nPerhaps they will be known to me one day, or have been known to me before, depending on whether fortune brought me to the places where they were explained; but I have utterly forgotten them now. And if I am a man of some reading, I am a man of no retention. \n\nThus I guarantee nothing for certain, except my intention to show to what extent my knowledge now extends. Let no one look at the subjects, but at my fashion of treating them. Let them see, in what I borrow, whether I have known how to choose what would fit my theme. For I make others say what I cannot say so well, sometimes through weakness of my language, sometimes through weakness of my senses. I do not count my borrowings, I weigh them.\n";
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
