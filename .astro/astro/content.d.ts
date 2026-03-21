declare module 'astro:content' {
	interface RenderResult {
		Content: import('astro/runtime/server/index.js').AstroComponentFactory;
		headings: import('astro').MarkdownHeading[];
		remarkPluginFrontmatter: Record<string, any>;
	}
	interface Render {
		'.md': Promise<RenderResult>;
	}

	export interface RenderedContent {
		html: string;
		metadata?: {
			imagePaths: Array<string>;
			[key: string]: unknown;
		};
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	/** @deprecated Use `getEntry` instead. */
	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	/** @deprecated Use `getEntry` instead. */
	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E,
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E,
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown,
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E,
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[],
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[],
	): Promise<CollectionEntry<C>[]>;

	export function render<C extends keyof AnyEntryMap>(
		entry: AnyEntryMap[C][string],
	): Promise<RenderResult>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C,
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C,
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		"essays": {
"a-custom-of-the-island-of-cea.md": {
	id: "a-custom-of-the-island-of-cea.md";
  slug: "a-custom-of-the-island-of-cea";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"all-things-have-their-season.md": {
	id: "all-things-have-their-season.md";
  slug: "all-things-have-their-season";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"an-apology-for-raymond-sebond.md": {
	id: "an-apology-for-raymond-sebond.md";
  slug: "an-apology-for-raymond-sebond";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"by-diverse-means.md": {
	id: "by-diverse-means.md";
  slug: "by-diverse-means";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"defence-of-seneca-and-plutarch.md": {
	id: "defence-of-seneca-and-plutarch.md";
  slug: "defence-of-seneca-and-plutarch";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"how-our-mind-hinders-itself.md": {
	id: "how-our-mind-hinders-itself.md";
  slug: "how-our-mind-hinders-itself";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"it-is-folly-to-measure-truth.md": {
	id: "it-is-folly-to-measure-truth.md";
  slug: "it-is-folly-to-measure-truth";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"not-to-counterfeit-being-sick.md": {
	id: "not-to-counterfeit-being-sick.md";
  slug: "not-to-counterfeit-being-sick";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"observations-on-caesar.md": {
	id: "observations-on-caesar.md";
  slug: "observations-on-caesar";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-a-consideration-upon-cicero.md": {
	id: "of-a-consideration-upon-cicero.md";
  slug: "of-a-consideration-upon-cicero";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-a-monstrous-child.md": {
	id: "of-a-monstrous-child.md";
  slug: "of-a-monstrous-child";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-a-saying-of-caesar.md": {
	id: "of-a-saying-of-caesar.md";
  slug: "of-a-saying-of-caesar";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-age.md": {
	id: "of-age.md";
  slug: "of-age";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-ancient-customs.md": {
	id: "of-ancient-customs.md";
  slug: "of-ancient-customs";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-anger.md": {
	id: "of-anger.md";
  slug: "of-anger";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-bad-means-to-good-ends.md": {
	id: "of-bad-means-to-good-ends.md";
  slug: "of-bad-means-to-good-ends";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-books.md": {
	id: "of-books.md";
  slug: "of-books";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-cannibals.md": {
	id: "of-cannibals.md";
  slug: "of-cannibals";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-coaches.md": {
	id: "of-coaches.md";
  slug: "of-coaches";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-conscience.md": {
	id: "of-conscience.md";
  slug: "of-conscience";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-constancy.md": {
	id: "of-constancy.md";
  slug: "of-constancy";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-cowardice-mother-of-cruelty.md": {
	id: "of-cowardice-mother-of-cruelty.md";
  slug: "of-cowardice-mother-of-cruelty";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-cripples.md": {
	id: "of-cripples.md";
  slug: "of-cripples";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-cruelty.md": {
	id: "of-cruelty.md";
  slug: "of-cruelty";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-custom.md": {
	id: "of-custom.md";
  slug: "of-custom";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-death.md": {
	id: "of-death.md";
  slug: "of-death";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-democritus-and-heraclitus.md": {
	id: "of-democritus-and-heraclitus.md";
  slug: "of-democritus-and-heraclitus";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-diversion.md": {
	id: "of-diversion.md";
  slug: "of-diversion";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-drunkenness.md": {
	id: "of-drunkenness.md";
  slug: "of-drunkenness";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-experience-of-age.md": {
	id: "of-experience-of-age.md";
  slug: "of-experience-of-age";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-experience.md": {
	id: "of-experience.md";
  slug: "of-experience";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-false-pretexts.md": {
	id: "of-false-pretexts.md";
  slug: "of-false-pretexts";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-fear.md": {
	id: "of-fear.md";
  slug: "of-fear";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-fortune.md": {
	id: "of-fortune.md";
  slug: "of-fortune";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-friendship.md": {
	id: "of-friendship.md";
  slug: "of-friendship";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-giving-the-lie.md": {
	id: "of-giving-the-lie.md";
  slug: "of-giving-the-lie";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-husbanding-your-will.md": {
	id: "of-husbanding-your-will.md";
  slug: "of-husbanding-your-will";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-idleness.md": {
	id: "of-idleness.md";
  slug: "of-idleness";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-judging-of-death.md": {
	id: "of-judging-of-death.md";
  slug: "of-judging-of-death";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-liars.md": {
	id: "of-liars.md";
  slug: "of-liars";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-liberty-of-conscience.md": {
	id: "of-liberty-of-conscience.md";
  slug: "of-liberty-of-conscience";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-moderation.md": {
	id: "of-moderation.md";
  slug: "of-moderation";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-names.md": {
	id: "of-names.md";
  slug: "of-names";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-not-communicating-honour.md": {
	id: "of-not-communicating-honour.md";
  slug: "of-not-communicating-honour";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-one-defect-in-government.md": {
	id: "of-one-defect-in-government.md";
  slug: "of-one-defect-in-government";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-pedantry.md": {
	id: "of-pedantry.md";
  slug: "of-pedantry";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-physiognomy.md": {
	id: "of-physiognomy.md";
  slug: "of-physiognomy";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-posting.md": {
	id: "of-posting.md";
  slug: "of-posting";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-practice.md": {
	id: "of-practice.md";
  slug: "of-practice";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-prayers.md": {
	id: "of-prayers.md";
  slug: "of-prayers";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-presumption.md": {
	id: "of-presumption.md";
  slug: "of-presumption";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-prognostications.md": {
	id: "of-prognostications.md";
  slug: "of-prognostications";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-punishment.md": {
	id: "of-punishment.md";
  slug: "of-punishment";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-quick-or-slow-speech.md": {
	id: "of-quick-or-slow-speech.md";
  slug: "of-quick-or-slow-speech";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-repentance.md": {
	id: "of-repentance.md";
  slug: "of-repentance";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-sadness.md": {
	id: "of-sadness.md";
  slug: "of-sadness";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-sleep.md": {
	id: "of-sleep.md";
  slug: "of-sleep";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-smells.md": {
	id: "of-smells.md";
  slug: "of-smells";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-solitude.md": {
	id: "of-solitude.md";
  slug: "of-solitude";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-sumptuary-laws.md": {
	id: "of-sumptuary-laws.md";
  slug: "of-sumptuary-laws";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-affection-of-fathers.md": {
	id: "of-the-affection-of-fathers.md";
  slug: "of-the-affection-of-fathers";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-arms-of-the-parthians.md": {
	id: "of-the-arms-of-the-parthians.md";
  slug: "of-the-arms-of-the-parthians";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-art-of-conference.md": {
	id: "of-the-art-of-conference.md";
  slug: "of-the-art-of-conference";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-battle-of-dreux.md": {
	id: "of-the-battle-of-dreux.md";
  slug: "of-the-battle-of-dreux";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-ceremony-of-kings.md": {
	id: "of-the-ceremony-of-kings.md";
  slug: "of-the-ceremony-of-kings";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-education-of-children.md": {
	id: "of-the-education-of-children.md";
  slug: "of-the-education-of-children";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-incommodity-of-greatness.md": {
	id: "of-the-incommodity-of-greatness.md";
  slug: "of-the-incommodity-of-greatness";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-inconsistency-of-our-actions.md": {
	id: "of-the-inconsistency-of-our-actions.md";
  slug: "of-the-inconsistency-of-our-actions";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-inequality-among-us.md": {
	id: "of-the-inequality-among-us.md";
  slug: "of-the-inequality-among-us";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-most-excellent-men.md": {
	id: "of-the-most-excellent-men.md";
  slug: "of-the-most-excellent-men";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-parley.md": {
	id: "of-the-parley.md";
  slug: "of-the-parley";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-parsimony-of-the-ancients.md": {
	id: "of-the-parsimony-of-the-ancients.md";
  slug: "of-the-parsimony-of-the-ancients";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-power-of-imagination.md": {
	id: "of-the-power-of-imagination.md";
  slug: "of-the-power-of-imagination";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-recompenses-of-honour.md": {
	id: "of-the-recompenses-of-honour.md";
  slug: "of-the-recompenses-of-honour";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-resemblance-of-children.md": {
	id: "of-the-resemblance-of-children.md";
  slug: "of-the-resemblance-of-children";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-roman-grandeur.md": {
	id: "of-the-roman-grandeur.md";
  slug: "of-the-roman-grandeur";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-soul-and-false-objects.md": {
	id: "of-the-soul-and-false-objects.md";
  slug: "of-the-soul-and-false-objects";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-uncertainty-of-judgment.md": {
	id: "of-the-uncertainty-of-judgment.md";
  slug: "of-the-uncertainty-of-judgment";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-the-useful-and-the-honourable.md": {
	id: "of-the-useful-and-the-honourable.md";
  slug: "of-the-useful-and-the-honourable";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-three-commerces.md": {
	id: "of-three-commerces.md";
  slug: "of-three-commerces";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-three-good-women.md": {
	id: "of-three-good-women.md";
  slug: "of-three-good-women";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-thumbs.md": {
	id: "of-thumbs.md";
  slug: "of-thumbs";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-triumphs.md": {
	id: "of-triumphs.md";
  slug: "of-triumphs";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-vain-subtleties.md": {
	id: "of-vain-subtleties.md";
  slug: "of-vain-subtleties";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-valour.md": {
	id: "of-valour.md";
  slug: "of-valour";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-vanity-in-words.md": {
	id: "of-vanity-in-words.md";
  slug: "of-vanity-in-words";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-vanity.md": {
	id: "of-vanity.md";
  slug: "of-vanity";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-virtue-book2.md": {
	id: "of-virtue-book2.md";
  slug: "of-virtue-book2";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-virtue.md": {
	id: "of-virtue.md";
  slug: "of-virtue";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"of-war-horses.md": {
	id: "of-war-horses.md";
  slug: "of-war-horses";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"our-affections-beyond-us.md": {
	id: "our-affections-beyond-us.md";
  slug: "our-affections-beyond-us";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"that-desire-is-augmented.md": {
	id: "that-desire-is-augmented.md";
  slug: "that-desire-is-augmented";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"that-intention-is-judge.md": {
	id: "that-intention-is-judge.md";
  slug: "that-intention-is-judge";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"that-men-are-not-to-judge.md": {
	id: "that-men-are-not-to-judge.md";
  slug: "that-men-are-not-to-judge";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"that-our-desires-are-increased.md": {
	id: "that-our-desires-are-increased.md";
  slug: "that-our-desires-are-increased";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"that-the-hour-of-parley.md": {
	id: "that-the-hour-of-parley.md";
  slug: "that-the-hour-of-parley";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"that-to-philosophise.md": {
	id: "that-to-philosophise.md";
  slug: "that-to-philosophise";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"that-we-laugh-and-cry.md": {
	id: "that-we-laugh-and-cry.md";
  slug: "that-we-laugh-and-cry";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"the-story-of-spurina.md": {
	id: "the-story-of-spurina.md";
  slug: "the-story-of-spurina";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"upon-some-verses-of-virgil.md": {
	id: "upon-some-verses-of-virgil.md";
  slug: "upon-some-verses-of-virgil";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
"we-taste-nothing-pure.md": {
	id: "we-taste-nothing-pure.md";
  slug: "we-taste-nothing-pure";
  body: string;
  collection: "essays";
  data: InferEntrySchema<"essays">
} & { render(): Render[".md"] };
};

	};

	type DataEntryMap = {
		
	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("../../src/content/config.js");
}
