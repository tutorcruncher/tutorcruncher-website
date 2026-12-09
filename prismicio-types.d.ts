import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

type ArticleDocumentDataSlicesSlice = MarkdownSlice | TableSlice | BodyTextSlice | FaqsSlice | YoutubeSlice

/**
 * Content for Article documents
 */
interface ArticleDocumentData {
	/**
	 * Category field in *Article*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: prismic.ContentRelationshipField<"category">;
	
	/**
	 * Title field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Author / Byline field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Defaults to 'The TutorCruncher Team' if left blank
	 * - **API ID Path**: article.author
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	author: prismic.KeyTextField;
	
	/**
	 * Pin to featured / top field in *Article*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: article.featured
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	featured: prismic.BooleanField;
	
	/**
	 * Featured Image (shown in the article) field in *Article*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.featured_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	featured_image: prismic.ImageField<never>;
	
	/**
	 * Thumbnail Image (shown in listings/cards) field in *Article*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.thumbnail_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	thumbnail_image: prismic.ImageField<never>;
	
	/**
	 * Publish Date field in *Article*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: Date the article was published
	 * - **API ID Path**: article.publishDate
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	publishDate: prismic.DateField;
	
	/**
	 * Updated Date field in *Article*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.updated_date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	updated_date: prismic.DateField;
	
	/**
	 * Content field in *Article*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.content
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Article*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ArticleDocumentDataSlicesSlice>;/**
	 * Custom URL field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.custom_url
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	custom_url: prismic.KeyTextField;
	
	/**
	 * Meta Title field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: article.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: article.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Article*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * No index field in *Article*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: article.no_index
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	no_index: prismic.BooleanField;
}

/**
 * Article document from Prismic
 *
 * - **API ID**: `article`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ArticleDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ArticleDocumentData>, "article", Lang>;

/**
 * Content for Category documents
 */
interface CategoryDocumentData {
	/**
	 * Title field in *Category*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: category.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
}

/**
 * Category document from Prismic
 *
 * - **API ID**: `category`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CategoryDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<CategoryDocumentData>, "category", Lang>;

/**
 * Item in *Community → Schemas*
 */
export interface CommunityDocumentDataSchemasItem {
	/**
	 * Schema field in *Community → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: community.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Community documents
 */
interface CommunityDocumentData {
	/**
	 * Hero eyebrow field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Community
	 * - **API ID Path**: community.hero_eyebrow
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	hero_eyebrow: prismic.KeyTextField;
	
	/**
	 * Hero heading field in *Community*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: community.hero_heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	hero_heading: prismic.RichTextField;
	
	/**
	 * Hero subheading field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: community.hero_subheading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	hero_subheading: prismic.KeyTextField;
	
	/**
	 * Hero button text field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Join the community
	 * - **API ID Path**: community.hero_button_text
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	hero_button_text: prismic.KeyTextField;
	
	/**
	 * Hero button link field in *Community*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: community.hero_button_link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	hero_button_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Intro heading field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: community.intro_heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro_heading: prismic.KeyTextField;
	
	/**
	 * Intro content field in *Community*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: community.intro_content
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro_content: prismic.RichTextField;
	
	/**
	 * Intro image field in *Community*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: community.intro_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	intro_image: prismic.ImageField<never>;
	
	/**
	 * Upcoming events title field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Upcoming Leaders in Tutoring events
	 * - **API ID Path**: community.upcoming_events_title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	upcoming_events_title: prismic.KeyTextField;
	
	/**
	 * Previous events title field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Catch up on previous events
	 * - **API ID Path**: community.previous_events_title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	previous_events_title: prismic.KeyTextField;
	
	/**
	 * Newsletter eyebrow field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Join the community
	 * - **API ID Path**: community.newsletter_eyebrow
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	newsletter_eyebrow: prismic.KeyTextField;
	
	/**
	 * Newsletter heading field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Never miss an event
	 * - **API ID Path**: community.newsletter_heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	newsletter_heading: prismic.KeyTextField;
	
	/**
	 * Newsletter description field in *Community*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: community.newsletter_description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	newsletter_description: prismic.RichTextField;
	
	/**
	 * Newsletter button text field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Subscribe
	 * - **API ID Path**: community.newsletter_button_text
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	newsletter_button_text: prismic.KeyTextField;/**
	 * Meta Title field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: community.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Community*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: community.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Community*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: community.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schemas field in *Community*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: community.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<CommunityDocumentDataSchemasItem>>;
}

/**
 * Community document from Prismic
 *
 * - **API ID**: `community`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CommunityDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<CommunityDocumentData>, "community", Lang>;

/**
 * Item in *Contact → Locations*
 */
export interface ContactDocumentDataLocationsItem {
	/**
	 * Name field in *Contact → Locations*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.locations[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Address field in *Contact → Locations*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.locations[].address
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	address: prismic.RichTextField;
	
	/**
	 * Email field in *Contact → Locations*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.locations[].email
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	email: prismic.KeyTextField;
	
	/**
	 * Phone number field in *Contact → Locations*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.locations[].phone_number
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	phone_number: prismic.KeyTextField;
	
	/**
	 * Opening hours field in *Contact → Locations*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.locations[].opening_hours
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	opening_hours: prismic.RichTextField;
	
	/**
	 * Longitude field in *Contact → Locations*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.locations[].longitude
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	longitude: prismic.KeyTextField;
	
	/**
	 * Latitude field in *Contact → Locations*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.locations[].latitude
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	latitude: prismic.KeyTextField;
}

type ContactDocumentDataSlicesSlice = never

/**
 * Item in *Contact → Schemas*
 */
export interface ContactDocumentDataSchemasItem {
	/**
	 * Schema field in *Contact → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Contact documents
 */
interface ContactDocumentData {
	/**
	 * Heading field in *Contact*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Subheading field in *Contact*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.subheading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subheading: prismic.KeyTextField;
	
	/**
	 * Content field in *Contact*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.content
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Locations field in *Contact*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.locations[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	locations: prismic.GroupField<Simplify<ContactDocumentDataLocationsItem>>;
	
	/**
	 * Slice Zone field in *Contact*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ContactDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Contact*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: contact.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Contact*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: contact.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Contact*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schema field in *Contact*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.schema
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
	
	/**
	 * Schemas field in *Contact*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<ContactDocumentDataSchemasItem>>;
}

/**
 * Contact document from Prismic
 *
 * - **API ID**: `contact`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ContactDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<ContactDocumentData>, "contact", Lang>;

type EbookDocumentDataSlicesSlice = never

/**
 * Content for Ebook documents
 */
interface EbookDocumentData {
	/**
	 * Title field in *Ebook*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ebook.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * description field in *Ebook*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ebook.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Image field in *Ebook*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ebook.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * file field in *Ebook*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ebook.file
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	file: prismic.LinkToMediaField<prismic.FieldState, never>;
	
	/**
	 * Slice Zone field in *Ebook*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ebook.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<EbookDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Ebook*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: ebook.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Ebook*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: ebook.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Ebook*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: ebook.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Ebook document from Prismic
 *
 * - **API ID**: `ebook`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type EbookDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<EbookDocumentData>, "ebook", Lang>;

/**
 * Content for Event documents
 */
interface EventDocumentData {
	/**
	 * Title field in *Event*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: event.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Event date & time field in *Event*
	 *
	 * - **Field Type**: Timestamp
	 * - **Placeholder**: Used to sort events into upcoming / previous
	 * - **API ID Path**: event.event_datetime
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/timestamp
	 */
	event_datetime: prismic.TimestampField;
	
	/**
	 * Time (display) field in *Event*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: e.g. 6:00pm – 9:00pm CDT
	 * - **API ID Path**: event.time
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	time: prismic.KeyTextField;
	
	/**
	 * Location field in *Event*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: e.g. Chicago
	 * - **API ID Path**: event.location
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	location: prismic.KeyTextField;
	
	/**
	 * Format field in *Event*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: In-person
	 * - **API ID Path**: event.format
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	format: prismic.SelectField<"In-person" | "Online", "filled">;
	
	/**
	 * Who's it for? field in *Event*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: event.audience
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	audience: prismic.KeyTextField;
	
	/**
	 * Button text field in *Event*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Get your place / Watch on demand
	 * - **API ID Path**: event.button_text
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	button_text: prismic.KeyTextField;
	
	/**
	 * Button link field in *Event*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: event.button_link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;/**
	 * Meta Title field in *Event*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: event.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Event*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: event.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Event*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: event.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Event document from Prismic
 *
 * - **API ID**: `event`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type EventDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<EventDocumentData>, "event", Lang>;

type FeatureDocumentDataSlicesSlice = InfoBoxListSlice | TextImageGridSlice | AccordionsSlice | LogosSlice | TestimonialsSlice | YoutubeSlice | HeroSlice | TeamListSlice | FaqsSlice | StatsSlice | BodyTextSlice | ArticlesSlice | CallToActionSlice

/**
 * Content for Feature documents
 */
interface FeatureDocumentData {
	/**
	 * Heading field in *Feature*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Feature*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<FeatureDocumentDataSlicesSlice>;/**
	 * List image field in *Feature*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature.list_image
	 * - **Tab**: List
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	list_image: prismic.ImageField<never>;
	
	/**
	 * List text field in *Feature*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature.list_text
	 * - **Tab**: List
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	list_text: prismic.KeyTextField;
	
	/**
	 * Order field in *Feature*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature.order
	 * - **Tab**: List
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	order: prismic.NumberField;/**
	 * Meta Title field in *Feature*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: feature.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Feature*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: feature.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Feature*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feature.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Feature document from Prismic
 *
 * - **API ID**: `feature`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type FeatureDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<FeatureDocumentData>, "feature", Lang>;

type FeaturesDocumentDataSlicesSlice = never

/**
 * Item in *Features → Schemas*
 */
export interface FeaturesDocumentDataSchemasItem {
	/**
	 * Schema field in *Features → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: features.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Features documents
 */
interface FeaturesDocumentData {
	/**
	 * Heading field in *Features*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: features.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Subheading field in *Features*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: features.subheading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subheading: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Features*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: features.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<FeaturesDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Features*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: features.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Features*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: features.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Features*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: features.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schema field in *Features*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: features.schema
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
	
	/**
	 * Schemas field in *Features*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: features.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<FeaturesDocumentDataSchemasItem>>;
}

/**
 * Features document from Prismic
 *
 * - **API ID**: `features`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type FeaturesDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<FeaturesDocumentData>, "features", Lang>;

/**
 * Item in *Home Page → Hero Images*
 */
export interface HomePageDocumentDataHeroImagesItem {
	/**
	 * Image field in *Home Page → Hero Images*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.hero_images[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

type HomePageDocumentDataSlicesSlice = AccordionsSlice | TestimonialsSlice | LogosSlice | TextImageGridSlice | ArticlesSlice | FaqsSlice | HomePricingSlice | HomeSecuritySlice | ReadyToGetStartedSlice | YoutubeSlice | ComparisonTableSlice

/**
 * Item in *Home Page → Schemas*
 */
export interface HomePageDocumentDataSchemasItem {
	/**
	 * Schema field in *Home Page → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Home Page documents
 */
interface HomePageDocumentData {
	/**
	 * Heading field in *Home Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Intro field in *Home Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.intro
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Hero Images field in *Home Page*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.hero_images[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	hero_images: prismic.GroupField<Simplify<HomePageDocumentDataHeroImagesItem>>;
	
	/**
	 * Slice Zone field in *Home Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomePageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Home Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: home_page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Home Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: home_page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Home Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schema field in *Home Page*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.schema
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
	
	/**
	 * Schemas field in *Home Page*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_page.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<HomePageDocumentDataSchemasItem>>;
}

/**
 * Home Page document from Prismic
 *
 * - **API ID**: `home_page`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomePageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomePageDocumentData>, "home_page", Lang>;

type IntegrationDocumentDataSlicesSlice = never

/**
 * Content for Integration documents
 */
interface IntegrationDocumentData {
	/**
	 * Title field in *Integration*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integration.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Logo field in *Integration*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integration.logo
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	logo: prismic.ImageField<never>;
	
	/**
	 * Category field in *Integration*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integration.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	category: prismic.SelectField<"Payments" | "Online Classrooms" | "Accounting Platforms" | "Other Integrations">;
	
	/**
	 * Screenshot field in *Integration*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integration.screenshot
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	screenshot: prismic.ImageField<never>;
	
	/**
	 * Description field in *Integration*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integration.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Intro field in *Integration*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integration.intro
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Integration*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integration.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<IntegrationDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Integration*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: integration.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Integration*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: integration.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Integration*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integration.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Integration document from Prismic
 *
 * - **API ID**: `integration`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type IntegrationDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<IntegrationDocumentData>, "integration", Lang>;

type IntegrationsDocumentDataSlicesSlice = TextImageGridSlice | CallToActionSlice | FaqsSlice | AccordionsSlice | BodyTextSlice | LogosSlice | StatsSlice | YoutubeSlice | MarkdownSlice | TestimonialsSlice | ReadyToGetStartedSlice

/**
 * Item in *Integrations → Schemas*
 */
export interface IntegrationsDocumentDataSchemasItem {
	/**
	 * Schema field in *Integrations → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integrations.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Integrations documents
 */
interface IntegrationsDocumentData {
	/**
	 * Heading field in *Integrations*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integrations.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Subheading field in *Integrations*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integrations.subheading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subheading: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Integrations*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integrations.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<IntegrationsDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Integrations*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: integrations.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Integrations*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: integrations.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Integrations*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integrations.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schema field in *Integrations*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integrations.schema
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
	
	/**
	 * Schemas field in *Integrations*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: integrations.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<IntegrationsDocumentDataSchemasItem>>;
}

/**
 * Integrations document from Prismic
 *
 * - **API ID**: `integrations`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type IntegrationsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<IntegrationsDocumentData>, "integrations", Lang>;

/**
 * Item in *Navigation → Links*
 */
export interface NavigationDocumentDataLinksItem {
	/**
	 * Label field in *Navigation → Links*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Optional - Label for the link
	 * - **API ID Path**: navigation.links[].label
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	label: prismic.RichTextField;
	
	/**
	 * Link field in *Navigation → Links*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: Link for navigation item
	 * - **API ID Path**: navigation.links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Navigation documents
 */
interface NavigationDocumentData {
	/**
	 * Homepage Label field in *Navigation*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Label for the homepage link
	 * - **API ID Path**: navigation.homepageLabel
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	homepageLabel: prismic.RichTextField;
	
	/**
	 * Links field in *Navigation*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: navigation.links[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	links: prismic.GroupField<Simplify<NavigationDocumentDataLinksItem>>;
}

/**
 * Navigation document from Prismic
 *
 * - **API ID**: `navigation`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type NavigationDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<NavigationDocumentData>, "navigation", Lang>;

/**
 * Content for Optional Extra documents
 */
interface OptionalExtraDocumentData {
	/**
	 * Category field in *Optional Extra*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: optional_extra.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	category: prismic.SelectField<"Payments" | "Lessons & Communications" | "Customisation" | "Support options">;
	
	/**
	 * Title field in *Optional Extra*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: optional_extra.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Image field in *Optional Extra*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: optional_extra.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Content field in *Optional Extra*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: optional_extra.content
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Optional Extra document from Prismic
 *
 * - **API ID**: `optional_extra`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type OptionalExtraDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<OptionalExtraDocumentData>, "optional_extra", Lang>;

type PageDocumentDataSlicesSlice = MarkdownSlice | YoutubeSlice | StatsSlice | TestimonialsSlice | CallToActionSlice | TeamListSlice | TextImageGridSlice | FaqsSlice | BodyTextSlice | ArticlesSlice | HeroSlice

/**
 * Item in *Page → Schemas*
 */
export interface PageDocumentDataSchemasItem {
	/**
	 * Schema field in *Page → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Page documents
 */
interface PageDocumentData {
	/**
	 * Title field in *Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title for the page
	 * - **API ID Path**: page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schema field in *Page*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.schema
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
	
	/**
	 * Schemas field in *Page*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<PageDocumentDataSchemasItem>>;
}

/**
 * Page document from Prismic
 *
 * - **API ID**: `page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PageDocumentData>, "page", Lang>;

/**
 * Item in *Pricing → Optional Extras*
 */
export interface PricingDocumentDataOptionalExtrasItem {
	/**
	 * Extra field in *Pricing → Optional Extras*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.optional_extras[].extra
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	extra: prismic.ContentRelationshipField<"optional_extra">;
}

type PricingDocumentDataSlicesSlice = TextImageGridSlice | AccordionsSlice | FaqsSlice | CallToActionSlice | BodyTextSlice

/**
 * Item in *Pricing → Schemas*
 */
export interface PricingDocumentDataSchemasItem {
	/**
	 * Schema field in *Pricing → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Pricing documents
 */
interface PricingDocumentData {
	/**
	 * Heading field in *Pricing*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Optional Extras field in *Pricing*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.optional_extras[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	optional_extras: prismic.GroupField<Simplify<PricingDocumentDataOptionalExtrasItem>>;
	
	/**
	 * Currency field in *Pricing*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.currency
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	currency: prismic.KeyTextField;
	
	/**
	 * PAYG Base Price field in *Pricing*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.payg_base_price
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	payg_base_price: prismic.KeyTextField;
	
	/**
	 * PAYG Payment Fees field in *Pricing*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.payg_payment_fees
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	payg_payment_fees: prismic.KeyTextField;
	
	/**
	 * Startup Base Price field in *Pricing*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.startup_base_price
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	startup_base_price: prismic.KeyTextField;
	
	/**
	 * Startup Payment Fees field in *Pricing*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.startup_payment_fees
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	startup_payment_fees: prismic.KeyTextField;
	
	/**
	 * Enterprise Base Price field in *Pricing*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.enterprise_base_price
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	enterprise_base_price: prismic.KeyTextField;
	
	/**
	 * Enterprise Limit field in *Pricing*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.enterprise_limit
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	enterprise_limit: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Pricing*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PricingDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Pricing*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: pricing.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Pricing*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: pricing.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Pricing*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schema field in *Pricing*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.schema
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
	
	/**
	 * Schemas field in *Pricing*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pricing.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<PricingDocumentDataSchemasItem>>;
}

/**
 * Pricing document from Prismic
 *
 * - **API ID**: `pricing`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PricingDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PricingDocumentData>, "pricing", Lang>;

/**
 * Content for Release documents
 */
interface ReleaseDocumentData {
	/**
	 * Release Name field in *Release*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: release.release_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	release_name: prismic.KeyTextField;
	
	/**
	 * Date field in *Release*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: release.date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	date: prismic.DateField;
	
	/**
	 * Changes field in *Release*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: release.changes
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	changes: prismic.RichTextField;/**
	 * Featured field in *Release*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: release.featured
	 * - **Tab**: Featured
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	featured: prismic.BooleanField;
	
	/**
	 * Preview field in *Release*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: release.preview
	 * - **Tab**: Featured
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	preview: prismic.BooleanField;
	
	/**
	 * Title field in *Release*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: release.title
	 * - **Tab**: Featured
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Video field in *Release*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: release.video
	 * - **Tab**: Featured
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	video: prismic.LinkToMediaField<prismic.FieldState, never>;
	
	/**
	 * Description field in *Release*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: release.description
	 * - **Tab**: Featured
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
}

/**
 * Release document from Prismic
 *
 * - **API ID**: `release`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ReleaseDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ReleaseDocumentData>, "release", Lang>;

type ReleasesDocumentDataSlicesSlice = MarkdownSlice | HeroSlice

/**
 * Item in *Releases → Schemas*
 */
export interface ReleasesDocumentDataSchemasItem {
	/**
	 * Schema field in *Releases → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: releases.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Releases documents
 */
interface ReleasesDocumentData {
	/**
	 * Slice Zone field in *Releases*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: releases.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ReleasesDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Releases*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: releases.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Releases*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: releases.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Releases*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: releases.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schema field in *Releases*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: releases.schema
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
	
	/**
	 * Schemas field in *Releases*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: releases.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<ReleasesDocumentDataSchemasItem>>;
}

/**
 * Releases document from Prismic
 *
 * - **API ID**: `releases`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ReleasesDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<ReleasesDocumentData>, "releases", Lang>;

type ReviewsDocumentDataSlicesSlice = TextImageGridSlice | CallToActionSlice | FaqsSlice | AccordionsSlice | BodyTextSlice | LogosSlice | StatsSlice | YoutubeSlice | MarkdownSlice | TestimonialsSlice | ReadyToGetStartedSlice

/**
 * Item in *Reviews → Schemas*
 */
export interface ReviewsDocumentDataSchemasItem {
	/**
	 * Schema field in *Reviews → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Reviews documents
 */
interface ReviewsDocumentData {
	/**
	 * Heading field in *Reviews*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Subheading field in *Reviews*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.subheading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subheading: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Reviews*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ReviewsDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Reviews*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: reviews.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Reviews*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: reviews.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Reviews*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schema field in *Reviews*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.schema
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
	
	/**
	 * Schemas field in *Reviews*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: reviews.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<ReviewsDocumentDataSchemasItem>>;
}

/**
 * Reviews document from Prismic
 *
 * - **API ID**: `reviews`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ReviewsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<ReviewsDocumentData>, "reviews", Lang>;

/**
 * Content for Schema documents
 */
interface SchemaDocumentData {
	/**
	 * Schema Script field in *Schema*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: schema.schema_script
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	schema_script: prismic.RichTextField;
}

/**
 * Schema document from Prismic
 *
 * - **API ID**: `schema`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SchemaDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<SchemaDocumentData>, "schema", Lang>;

type SolutionsDocumentDataSlicesSlice = InfoBoxListSlice | TextImageGridSlice | LogosSlice | AccordionsSlice | TestimonialsSlice | StatsSlice | YoutubeSlice | TeamListSlice | HeroSlice | CallToActionSlice | BodyTextSlice | ArticlesSlice | FaqsSlice

/**
 * Item in *Solution → Schemas*
 */
export interface SolutionsDocumentDataSchemasItem {
	/**
	 * Schema field in *Solution → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: solutions.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Solution documents
 */
interface SolutionsDocumentData {
	/**
	 * Slice Zone field in *Solution*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: solutions.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<SolutionsDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Solution*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: solutions.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Solution*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: solutions.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Solution*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: solutions.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schema field in *Solution*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: solutions.schema
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
	
	/**
	 * Schemas field in *Solution*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: solutions.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<SolutionsDocumentDataSchemasItem>>;
}

/**
 * Solution document from Prismic
 *
 * - **API ID**: `solutions`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SolutionsDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<SolutionsDocumentData>, "solutions", Lang>;

type TestimonialDocumentDataSlicesSlice = never

/**
 * Content for Testimonial documents
 */
interface TestimonialDocumentData {
	/**
	 * Short Testimonial field in *Testimonial*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.short_testimonial
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	short_testimonial: prismic.KeyTextField;
	
	/**
	 * Testimonial field in *Testimonial*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.testimonial
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	testimonial: prismic.RichTextField;
	
	/**
	 * Company logo field in *Testimonial*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.company_logo
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	company_logo: prismic.ImageField<never>;
	
	/**
	 * Company name field in *Testimonial*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.company_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	company_name: prismic.KeyTextField;
	
	/**
	 * Reviewer image field in *Testimonial*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.reviewer_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	reviewer_image: prismic.ImageField<never>;
	
	/**
	 * Reviewer name field in *Testimonial*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.reviewer_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	reviewer_name: prismic.KeyTextField;
	
	/**
	 * Reviewer role field in *Testimonial*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.reviewer_role
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	reviewer_role: prismic.KeyTextField;
	
	/**
	 * Price plan field in *Testimonial*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.segment
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	segment: prismic.SelectField<"Pay as you go" | "Startup" | "Enterprise">;
	
	/**
	 * Location field in *Testimonial*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.location
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	location: prismic.SelectField<"US" | "UK" | "ROW">;
	
	/**
	 * Tag override (optional) field in *Testimonial*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Defaults to 'Location - Price plan', e.g. US - Pay as you go
	 * - **API ID Path**: testimonial.tag
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tag: prismic.KeyTextField;
	
	/**
	 * Slice Zone field in *Testimonial*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonial.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<TestimonialDocumentDataSlicesSlice>;
}

/**
 * Testimonial document from Prismic
 *
 * - **API ID**: `testimonial`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TestimonialDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<TestimonialDocumentData>, "testimonial", Lang>;

type TutoringCalculatorDocumentDataSlicesSlice = never

/**
 * Item in *Tutoring Calculator → Schemas*
 */
export interface TutoringCalculatorDocumentDataSchemasItem {
	/**
	 * Schema field in *Tutoring Calculator → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tutoring_calculator.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for Tutoring Calculator documents
 */
interface TutoringCalculatorDocumentData {
	/**
	 * Heading field in *Tutoring Calculator*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tutoring_calculator.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Intro field in *Tutoring Calculator*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tutoring_calculator.intro
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
	
	/**
	 * Content field in *Tutoring Calculator*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tutoring_calculator.content
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Tutoring Calculator*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tutoring_calculator.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<TutoringCalculatorDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Tutoring Calculator*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: tutoring_calculator.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Tutoring Calculator*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: tutoring_calculator.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Tutoring Calculator*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tutoring_calculator.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schemas field in *Tutoring Calculator*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tutoring_calculator.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<TutoringCalculatorDocumentDataSchemasItem>>;
}

/**
 * Tutoring Calculator document from Prismic
 *
 * - **API ID**: `tutoring_calculator`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TutoringCalculatorDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<TutoringCalculatorDocumentData>, "tutoring_calculator", Lang>;

/**
 * Item in *US Landing Page → Hero Images*
 */
export interface UsLandingDocumentDataHeroImagesItem {
	/**
	 * Image field in *US Landing Page → Hero Images*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: us_landing.hero_images[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

type UsLandingDocumentDataSlicesSlice = AccordionsSlice | TestimonialsSlice | LogosSlice | TextImageGridSlice | InfoBoxListSlice | ArticlesSlice | FaqsSlice | HomePricingSlice | HomeSecuritySlice | ReadyToGetStartedSlice

/**
 * Item in *US Landing Page → Schemas*
 */
export interface UsLandingDocumentDataSchemasItem {
	/**
	 * Schema field in *US Landing Page → Schemas*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: us_landing.schemas[].schema
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
}

/**
 * Content for US Landing Page documents
 */
interface UsLandingDocumentData {
	/**
	 * Hero Eyebrow field in *US Landing Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Built for US tutoring businesses
	 * - **API ID Path**: us_landing.eyebrow
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Hero Heading field in *US Landing Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: us_landing.heading
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Hero Intro field in *US Landing Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: us_landing.intro
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Hero Trust Line field in *US Landing Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Trusted by 1,800+ companies · 4.8 average rating · 2M+ lessons delivered · US-based customer support
	 * - **API ID Path**: us_landing.trust_line
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	trust_line: prismic.KeyTextField;
	
	/**
	 * Primary CTA Label field in *US Landing Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Start free trial
	 * - **API ID Path**: us_landing.cta_primary_label
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	cta_primary_label: prismic.KeyTextField;
	
	/**
	 * Primary CTA Link field in *US Landing Page*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: https://app.tutorcruncher.com/start/1/
	 * - **API ID Path**: us_landing.cta_primary_link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta_primary_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Secondary CTA Label field in *US Landing Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Book a call
	 * - **API ID Path**: us_landing.cta_secondary_label
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	cta_secondary_label: prismic.KeyTextField;
	
	/**
	 * Secondary CTA Link field in *US Landing Page*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: /book-a-call
	 * - **API ID Path**: us_landing.cta_secondary_link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	cta_secondary_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Hero Images field in *US Landing Page*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: us_landing.hero_images[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	hero_images: prismic.GroupField<Simplify<UsLandingDocumentDataHeroImagesItem>>;
	
	/**
	 * Slice Zone field in *US Landing Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: us_landing.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<UsLandingDocumentDataSlicesSlice>;/**
	 * Meta Title field in *US Landing Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: us_landing.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *US Landing Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: us_landing.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *US Landing Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: us_landing.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Schema field in *US Landing Page*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: us_landing.schema
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	schema: prismic.ContentRelationshipField<"schema">;
	
	/**
	 * Schemas field in *US Landing Page*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: us_landing.schemas[]
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	schemas: prismic.GroupField<Simplify<UsLandingDocumentDataSchemasItem>>;
}

/**
 * US Landing Page document from Prismic
 *
 * - **API ID**: `us_landing`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type UsLandingDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<UsLandingDocumentData>, "us_landing", Lang>;

export type AllDocumentTypes = ArticleDocument | CategoryDocument | CommunityDocument | ContactDocument | EbookDocument | EventDocument | FeatureDocument | FeaturesDocument | HomePageDocument | IntegrationDocument | IntegrationsDocument | NavigationDocument | OptionalExtraDocument | PageDocument | PricingDocument | ReleaseDocument | ReleasesDocument | ReviewsDocument | SchemaDocument | SolutionsDocument | TestimonialDocument | TutoringCalculatorDocument | UsLandingDocument;

/**
 * Item in *Accordions → Default → Primary → Content*
 */
export interface AccordionsSliceDefaultPrimaryContentItem {
	/**
	 * Heading field in *Accordions → Default → Primary → Content*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: accordions.default.primary.content[].heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Content field in *Accordions → Default → Primary → Content*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: accordions.default.primary.content[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Image field in *Accordions → Default → Primary → Content*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: accordions.default.primary.content[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Primary content in *Accordions → Default → Primary*
 */
export interface AccordionsSliceDefaultPrimary {
	/**
	 * Heading field in *Accordions → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: accordions.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Background colour field in *Accordions → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Cream
	 * - **API ID Path**: accordions.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
	
	/**
	 * Content field in *Accordions → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: accordions.default.primary.content[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	content: prismic.GroupField<Simplify<AccordionsSliceDefaultPrimaryContentItem>>;
}

/**
 * Default variation for Accordions Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AccordionsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AccordionsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Accordions*
 */
type AccordionsSliceVariation = AccordionsSliceDefault

/**
 * Accordions Shared Slice
 *
 * - **API ID**: `accordions`
 * - **Description**: Accordions
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AccordionsSlice = prismic.SharedSlice<"accordions", AccordionsSliceVariation>;

/**
 * Item in *Articles → Default → Primary → Articles*
 */
export interface ArticlesSliceDefaultPrimaryArticlesItem {
	/**
	 * Article field in *Articles → Default → Primary → Articles*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: articles.default.primary.articles[].article
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	article: prismic.ContentRelationshipField<"article">;
}

/**
 * Primary content in *Articles → Default → Primary*
 */
export interface ArticlesSliceDefaultPrimary {
	/**
	 * Heading field in *Articles → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: articles.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Background colour field in *Articles → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Cream
	 * - **API ID Path**: articles.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
	
	/**
	 * Show all button field in *Articles → Default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: articles.default.primary.show_all_button
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_all_button: prismic.BooleanField;
	
	/**
	 * Articles field in *Articles → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: articles.default.primary.articles[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	articles: prismic.GroupField<Simplify<ArticlesSliceDefaultPrimaryArticlesItem>>;
}

/**
 * Default variation for Articles Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ArticlesSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ArticlesSliceDefaultPrimary>, never>;

/**
 * Primary content in *Articles → Articles - By Category → Primary*
 */
export interface ArticlesSliceArticlesByCategoryPrimary {
	/**
	 * Heading field in *Articles → Articles - By Category → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: articles.articlesByCategory.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Background colour field in *Articles → Articles - By Category → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Cream
	 * - **API ID Path**: articles.articlesByCategory.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
	
	/**
	 * Show all button field in *Articles → Articles - By Category → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: articles.articlesByCategory.primary.show_all_button
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_all_button: prismic.BooleanField;
	
	/**
	 * Category field in *Articles → Articles - By Category → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: articles.articlesByCategory.primary.category
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	category: prismic.ContentRelationshipField<"category">;
}

/**
 * Articles - By Category variation for Articles Slice
 *
 * - **API ID**: `articlesByCategory`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ArticlesSliceArticlesByCategory = prismic.SharedSliceVariation<"articlesByCategory", Simplify<ArticlesSliceArticlesByCategoryPrimary>, never>;

/**
 * Slice variation for *Articles*
 */
type ArticlesSliceVariation = ArticlesSliceDefault | ArticlesSliceArticlesByCategory

/**
 * Articles Shared Slice
 *
 * - **API ID**: `articles`
 * - **Description**: Articles
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ArticlesSlice = prismic.SharedSlice<"articles", ArticlesSliceVariation>;

/**
 * Primary content in *Body → Default → Primary*
 */
export interface BodyTextSliceDefaultPrimary {
	/**
	 * Content field in *Body → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: body_text.default.primary.content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Background colour field in *Body → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: body_text.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"White" | "Blue" | "Cream">;
}

/**
 * Default variation for Body Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BodyTextSliceDefault = prismic.SharedSliceVariation<"default", Simplify<BodyTextSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Body*
 */
type BodyTextSliceVariation = BodyTextSliceDefault

/**
 * Body Shared Slice
 *
 * - **API ID**: `body_text`
 * - **Description**: BodyText
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BodyTextSlice = prismic.SharedSlice<"body_text", BodyTextSliceVariation>;

/**
 * Primary content in *CallToAction → Default → Primary*
 */
export interface CallToActionSliceDefaultPrimary {
	/**
	 * Background colour field in *CallToAction → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Cream
	 * - **API ID Path**: call_to_action.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
	
	/**
	 * Show Image field in *CallToAction → Default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: call_to_action.default.primary.show_image
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_image: prismic.BooleanField;
}

/**
 * Default variation for CallToAction Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CallToActionSliceDefaultPrimary>, never>;

/**
 * Slice variation for *CallToAction*
 */
type CallToActionSliceVariation = CallToActionSliceDefault

/**
 * CallToAction Shared Slice
 *
 * - **API ID**: `call_to_action`
 * - **Description**: CallToAction
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSlice = prismic.SharedSlice<"call_to_action", CallToActionSliceVariation>;

/**
 * Primary content in *ComparisonTable → Default → Primary*
 */
export interface ComparisonTableSliceDefaultPrimary {
	/**
	 * Heading field in *ComparisonTable → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: comparison_table.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Subheading field in *ComparisonTable → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: comparison_table.default.primary.subheading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subheading: prismic.KeyTextField;
	
	/**
	 * Table (header row: blank, TutorCruncher, others. Cells: Yes, No or text) field in *ComparisonTable → Default → Primary*
	 *
	 * - **Field Type**: Table
	 * - **Placeholder**: *None*
	 * - **API ID Path**: comparison_table.default.primary.table
	 * - **Documentation**: https://prismic.io/docs/fields/table
	 */
	table: prismic.TableField;
	
	/**
	 * Background colour field in *ComparisonTable → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: White
	 * - **API ID Path**: comparison_table.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
}

/**
 * Default variation for ComparisonTable Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ComparisonTableSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ComparisonTableSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ComparisonTable*
 */
type ComparisonTableSliceVariation = ComparisonTableSliceDefault

/**
 * ComparisonTable Shared Slice
 *
 * - **API ID**: `comparison_table`
 * - **Description**: Compare TutorCruncher with other products
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ComparisonTableSlice = prismic.SharedSlice<"comparison_table", ComparisonTableSliceVariation>;

/**
 * Item in *Faqs → Default → Primary → Faqs*
 */
export interface FaqsSliceDefaultPrimaryFaqsItem {
	/**
	 * Question field in *Faqs → Default → Primary → Faqs*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.default.primary.faqs[].question
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	question: prismic.KeyTextField;
	
	/**
	 * Answer field in *Faqs → Default → Primary → Faqs*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.default.primary.faqs[].answer
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	answer: prismic.RichTextField;
}

/**
 * Primary content in *Faqs → Default → Primary*
 */
export interface FaqsSliceDefaultPrimary {
	/**
	 * Title field in *Faqs → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Background colour field in *Faqs → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Cream
	 * - **API ID Path**: faqs.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
	
	/**
	 * Faqs field in *Faqs → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faqs.default.primary.faqs[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	faqs: prismic.GroupField<Simplify<FaqsSliceDefaultPrimaryFaqsItem>>;
}

/**
 * Default variation for Faqs Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FaqsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Faqs*
 */
type FaqsSliceVariation = FaqsSliceDefault

/**
 * Faqs Shared Slice
 *
 * - **API ID**: `faqs`
 * - **Description**: Faqs
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqsSlice = prismic.SharedSlice<"faqs", FaqsSliceVariation>;

/**
 * Primary content in *Hero → Default → Primary*
 */
export interface HeroSliceDefaultPrimary {
	/**
	 * Heading field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Intro field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
}

/**
 * Default variation for Hero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HeroSliceDefaultPrimary>, never>;

/**
 * Primary content in *Hero → Solution Hero → Primary*
 */
export interface HeroSliceSolutionHeroPrimary {
	/**
	 * Heading field in *Hero → Solution Hero → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.solutionHero.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Intro field in *Hero → Solution Hero → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.solutionHero.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Pricing Tier field in *Hero → Solution Hero → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.solutionHero.primary.pricing_tier
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	pricing_tier: prismic.SelectField<"payg" | "startup" | "enterprise">;
}

/**
 * Solution Hero variation for Hero Slice
 *
 * - **API ID**: `solutionHero`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceSolutionHero = prismic.SharedSliceVariation<"solutionHero", Simplify<HeroSliceSolutionHeroPrimary>, never>;

/**
 * Slice variation for *Hero*
 */
type HeroSliceVariation = HeroSliceDefault | HeroSliceSolutionHero

/**
 * Hero Shared Slice
 *
 * - **API ID**: `hero`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlice = prismic.SharedSlice<"hero", HeroSliceVariation>;

/**
 * Primary content in *HomePricing → Default → Primary*
 */
export interface HomePricingSliceDefaultPrimary {
	/**
	 * Background colour field in *HomePricing → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: White
	 * - **API ID Path**: home_pricing.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
	
	/**
	 * Currency field in *HomePricing → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: GBP
	 * - **API ID Path**: home_pricing.default.primary.currency
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	currency: prismic.SelectField<"GBP" | "USD", "filled">;
}

/**
 * Default variation for HomePricing Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HomePricingSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HomePricingSliceDefaultPrimary>, never>;

/**
 * Slice variation for *HomePricing*
 */
type HomePricingSliceVariation = HomePricingSliceDefault

/**
 * HomePricing Shared Slice
 *
 * - **API ID**: `home_pricing`
 * - **Description**: HomePricing
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HomePricingSlice = prismic.SharedSlice<"home_pricing", HomePricingSliceVariation>;

/**
 * Primary content in *HomeSecurity → Default → Primary*
 */
export interface HomeSecuritySliceDefaultPrimary {
	/**
	 * Background colour field in *HomeSecurity → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Blue
	 * - **API ID Path**: home_security.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
}

/**
 * Default variation for HomeSecurity Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HomeSecuritySliceDefault = prismic.SharedSliceVariation<"default", Simplify<HomeSecuritySliceDefaultPrimary>, never>;

/**
 * Slice variation for *HomeSecurity*
 */
type HomeSecuritySliceVariation = HomeSecuritySliceDefault

/**
 * HomeSecurity Shared Slice
 *
 * - **API ID**: `home_security`
 * - **Description**: HomeSecurity
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HomeSecuritySlice = prismic.SharedSlice<"home_security", HomeSecuritySliceVariation>;

/**
 * Item in *InfoBoxList → Default → Primary → Features*
 */
export interface InfoBoxListSliceDefaultPrimaryFeaturesItem {
	/**
	 * Icon field in *InfoBoxList → Default → Primary → Features*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: info_box_list.default.primary.features[].icon
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	icon: prismic.ImageField<never>;
	
	/**
	 * Title field in *InfoBoxList → Default → Primary → Features*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: info_box_list.default.primary.features[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *InfoBoxList → Default → Primary → Features*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: info_box_list.default.primary.features[].intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Content field in *InfoBoxList → Default → Primary → Features*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: info_box_list.default.primary.features[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Primary content in *InfoBoxList → Default → Primary*
 */
export interface InfoBoxListSliceDefaultPrimary {
	/**
	 * Title field in *InfoBoxList → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: info_box_list.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Background colour field in *InfoBoxList → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Cream
	 * - **API ID Path**: info_box_list.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
	
	/**
	 * Features field in *InfoBoxList → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: info_box_list.default.primary.features[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	features: prismic.GroupField<Simplify<InfoBoxListSliceDefaultPrimaryFeaturesItem>>;
}

/**
 * Default variation for InfoBoxList Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InfoBoxListSliceDefault = prismic.SharedSliceVariation<"default", Simplify<InfoBoxListSliceDefaultPrimary>, never>;

/**
 * Slice variation for *InfoBoxList*
 */
type InfoBoxListSliceVariation = InfoBoxListSliceDefault

/**
 * InfoBoxList Shared Slice
 *
 * - **API ID**: `info_box_list`
 * - **Description**: InfoBoxList
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InfoBoxListSlice = prismic.SharedSlice<"info_box_list", InfoBoxListSliceVariation>;

/**
 * Item in *Logos → Default → Primary → Logo*
 */
export interface LogosSliceDefaultPrimaryLogoItem {
	/**
	 * Image field in *Logos → Default → Primary → Logo*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: logos.default.primary.logo[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Primary content in *Logos → Default → Primary*
 */
export interface LogosSliceDefaultPrimary {
	/**
	 * Heading field in *Logos → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: logos.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Background colour field in *Logos → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: White
	 * - **API ID Path**: logos.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
	
	/**
	 * Logo field in *Logos → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: logos.default.primary.logo[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	logo: prismic.GroupField<Simplify<LogosSliceDefaultPrimaryLogoItem>>;
}

/**
 * Default variation for Logos Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type LogosSliceDefault = prismic.SharedSliceVariation<"default", Simplify<LogosSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Logos*
 */
type LogosSliceVariation = LogosSliceDefault

/**
 * Logos Shared Slice
 *
 * - **API ID**: `logos`
 * - **Description**: Logos
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type LogosSlice = prismic.SharedSlice<"logos", LogosSliceVariation>;

/**
 * Primary content in *Markdown → Default → Primary*
 */
export interface MarkdownSliceDefaultPrimary {
	/**
	 * Markdown field in *Markdown → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: markdown.default.primary.markdown
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	markdown: prismic.RichTextField;
}

/**
 * Default variation for Markdown Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MarkdownSliceDefault = prismic.SharedSliceVariation<"default", Simplify<MarkdownSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Markdown*
 */
type MarkdownSliceVariation = MarkdownSliceDefault

/**
 * Markdown Shared Slice
 *
 * - **API ID**: `markdown`
 * - **Description**: Markdown
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type MarkdownSlice = prismic.SharedSlice<"markdown", MarkdownSliceVariation>;

/**
 * Primary content in *ReadyToGetStarted → Default → Primary*
 */
export interface ReadyToGetStartedSliceDefaultPrimary {
	/**
	 * Heading field in *ReadyToGetStarted → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Ready to cut your admin time by 60%?
	 * - **API ID Path**: ready_to_get_started.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Background colour field in *ReadyToGetStarted → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Cream
	 * - **API ID Path**: ready_to_get_started.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
}

/**
 * Default variation for ReadyToGetStarted Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ReadyToGetStartedSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ReadyToGetStartedSliceDefaultPrimary>, never>;

/**
 * Slice variation for *ReadyToGetStarted*
 */
type ReadyToGetStartedSliceVariation = ReadyToGetStartedSliceDefault

/**
 * ReadyToGetStarted Shared Slice
 *
 * - **API ID**: `ready_to_get_started`
 * - **Description**: ReadyToGetStarted
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ReadyToGetStartedSlice = prismic.SharedSlice<"ready_to_get_started", ReadyToGetStartedSliceVariation>;

/**
 * Item in *Stats → Default → Primary → Stats*
 */
export interface StatsSliceDefaultPrimaryStatsItem {
	/**
	 * Image field in *Stats → Default → Primary → Stats*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: stats.default.primary.stats[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Percent field in *Stats → Default → Primary → Stats*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: stats.default.primary.stats[].percent
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	percent: prismic.KeyTextField;
	
	/**
	 * Description field in *Stats → Default → Primary → Stats*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: stats.default.primary.stats[].description
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
	
	/**
	 * Source field in *Stats → Default → Primary → Stats*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Context/source for this statistic
	 * - **API ID Path**: stats.default.primary.stats[].source
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	source: prismic.KeyTextField;
}

/**
 * Primary content in *Stats → Default → Primary*
 */
export interface StatsSliceDefaultPrimary {
	/**
	 * Background colour field in *Stats → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Cream
	 * - **API ID Path**: stats.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
	
	/**
	 * Heading field in *Stats → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: stats.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Stats field in *Stats → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: stats.default.primary.stats[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	stats: prismic.GroupField<Simplify<StatsSliceDefaultPrimaryStatsItem>>;
}

/**
 * Default variation for Stats Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type StatsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<StatsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Stats*
 */
type StatsSliceVariation = StatsSliceDefault

/**
 * Stats Shared Slice
 *
 * - **API ID**: `stats`
 * - **Description**: Stats
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type StatsSlice = prismic.SharedSlice<"stats", StatsSliceVariation>;

/**
 * Primary content in *Table → Default → Primary*
 */
export interface TableSliceDefaultPrimary {
	/**
	 * Table field in *Table → Default → Primary*
	 *
	 * - **Field Type**: Table
	 * - **Placeholder**: *None*
	 * - **API ID Path**: table.default.primary.table
	 * - **Documentation**: https://prismic.io/docs/fields/table
	 */
	table: prismic.TableField;
}

/**
 * Default variation for Table Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TableSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TableSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Table*
 */
type TableSliceVariation = TableSliceDefault

/**
 * Table Shared Slice
 *
 * - **API ID**: `table`
 * - **Description**: Table
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TableSlice = prismic.SharedSlice<"table", TableSliceVariation>;

/**
 * Item in *TeamList → Default → Primary → Team Members*
 */
export interface TeamListSliceDefaultPrimaryTeamMembersItem {
	/**
	 * Name field in *TeamList → Default → Primary → Team Members*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.default.primary.team_members[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Role field in *TeamList → Default → Primary → Team Members*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.default.primary.team_members[].role
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	role: prismic.KeyTextField;
	
	/**
	 * Intro field in *TeamList → Default → Primary → Team Members*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.default.primary.team_members[].intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Image field in *TeamList → Default → Primary → Team Members*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.default.primary.team_members[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Item in *TeamList → Sales Team → Primary → Team Members*
 */
export interface TeamListSliceSalesTeamPrimaryTeamMembersItem {
	/**
	 * Name field in *TeamList → Sales Team → Primary → Team Members*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.salesTeam.primary.team_members[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Role field in *TeamList → Sales Team → Primary → Team Members*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.salesTeam.primary.team_members[].role
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	role: prismic.KeyTextField;
	
	/**
	 * Intro field in *TeamList → Sales Team → Primary → Team Members*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.salesTeam.primary.team_members[].intro
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Image field in *TeamList → Sales Team → Primary → Team Members*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.salesTeam.primary.team_members[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Primary content in *TeamList → Default → Primary*
 */
export interface TeamListSliceDefaultPrimary {
	/**
	 * Heading field in *TeamList → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Team Members field in *TeamList → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.default.primary.team_members[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	team_members: prismic.GroupField<Simplify<TeamListSliceDefaultPrimaryTeamMembersItem>>;
}

/**
 * Default variation for TeamList Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamListSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TeamListSliceDefaultPrimary>, never>;

/**
 * Primary content in *TeamList → Sales Team → Primary*
 */
export interface TeamListSliceSalesTeamPrimary {
	/**
	 * Heading field in *TeamList → Sales Team → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.salesTeam.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Team Members field in *TeamList → Sales Team → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_list.salesTeam.primary.team_members[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	team_members: prismic.GroupField<Simplify<TeamListSliceSalesTeamPrimaryTeamMembersItem>>;
}

/**
 * Sales Team variation for TeamList Slice
 *
 * - **API ID**: `salesTeam`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamListSliceSalesTeam = prismic.SharedSliceVariation<"salesTeam", Simplify<TeamListSliceSalesTeamPrimary>, never>;

/**
 * Slice variation for *TeamList*
 */
type TeamListSliceVariation = TeamListSliceDefault | TeamListSliceSalesTeam

/**
 * TeamList Shared Slice
 *
 * - **API ID**: `team_list`
 * - **Description**: TeamList
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamListSlice = prismic.SharedSlice<"team_list", TeamListSliceVariation>;

/**
 * Item in *Testimonials → Default → Primary → Testimonials*
 */
export interface TestimonialsSliceDefaultPrimaryTestimonialsItem {
	/**
	 * Testimonial  field in *Testimonials → Default → Primary → Testimonials*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonials.default.primary.testimonials[].testimonial
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	testimonial: prismic.ContentRelationshipField<"testimonial">;
}

/**
 * Primary content in *Testimonials → Default → Primary*
 */
export interface TestimonialsSliceDefaultPrimary {
	/**
	 * Background colour field in *Testimonials → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Blue
	 * - **API ID Path**: testimonials.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Blue" | "Cream" | "White", "filled">;
	
	/**
	 * Heading field in *Testimonials → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonials.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Testimonials field in *Testimonials → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: testimonials.default.primary.testimonials[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	testimonials: prismic.GroupField<Simplify<TestimonialsSliceDefaultPrimaryTestimonialsItem>>;
}

/**
 * Default variation for Testimonials Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TestimonialsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TestimonialsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Testimonials*
 */
type TestimonialsSliceVariation = TestimonialsSliceDefault

/**
 * Testimonials Shared Slice
 *
 * - **API ID**: `testimonials`
 * - **Description**: Testimonials
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TestimonialsSlice = prismic.SharedSlice<"testimonials", TestimonialsSliceVariation>;

/**
 * Item in *AlternatingGrid → default → Primary → content*
 */
export interface TextImageGridSliceDefaultPrimaryContentItem {
	/**
	 * heading field in *AlternatingGrid → default → Primary → content*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.default.primary.content[].heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * content field in *AlternatingGrid → default → Primary → content*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.default.primary.content[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Button text field in *AlternatingGrid → default → Primary → content*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.default.primary.content[].button_text
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	button_text: prismic.KeyTextField;
	
	/**
	 * Button link field in *AlternatingGrid → default → Primary → content*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.default.primary.content[].button_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * image field in *AlternatingGrid → default → Primary → content*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.default.primary.content[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image postion field in *AlternatingGrid → default → Primary → content*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Right
	 * - **API ID Path**: text_image_grid.default.primary.content[].image_postion
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	image_postion: prismic.SelectField<"Right" | "Left", "filled">;
}

/**
 * Item in *AlternatingGrid → has background → Primary → content*
 */
export interface TextImageGridSliceWithBackgroundPrimaryContentItem {
	/**
	 * heading field in *AlternatingGrid → has background → Primary → content*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.withBackground.primary.content[].heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * content field in *AlternatingGrid → has background → Primary → content*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.withBackground.primary.content[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Button text field in *AlternatingGrid → has background → Primary → content*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.withBackground.primary.content[].button_text
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	button_text: prismic.KeyTextField;
	
	/**
	 * Button link field in *AlternatingGrid → has background → Primary → content*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.withBackground.primary.content[].button_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * image field in *AlternatingGrid → has background → Primary → content*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.withBackground.primary.content[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image postion field in *AlternatingGrid → has background → Primary → content*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Right
	 * - **API ID Path**: text_image_grid.withBackground.primary.content[].image_postion
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	image_postion: prismic.SelectField<"Right" | "Left", "filled">;
}

/**
 * Primary content in *AlternatingGrid → default → Primary*
 */
export interface TextImageGridSliceDefaultPrimary {
	/**
	 * Heading field in *AlternatingGrid → default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Background colour field in *AlternatingGrid → default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Cream
	 * - **API ID Path**: text_image_grid.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue" | "White", "filled">;
	
	/**
	 * Show CTA buttons (free trial + book a call) field in *AlternatingGrid → default → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: text_image_grid.default.primary.show_cta
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_cta: prismic.BooleanField;
	
	/**
	 * content field in *AlternatingGrid → default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.default.primary.content[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	content: prismic.GroupField<Simplify<TextImageGridSliceDefaultPrimaryContentItem>>;
}

/**
 * default variation for AlternatingGrid Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextImageGridSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TextImageGridSliceDefaultPrimary>, never>;

/**
 * Primary content in *AlternatingGrid → has background → Primary*
 */
export interface TextImageGridSliceWithBackgroundPrimary {
	/**
	 * Heading field in *AlternatingGrid → has background → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.withBackground.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Background colour field in *AlternatingGrid → has background → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Cream
	 * - **API ID Path**: text_image_grid.withBackground.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"Cream" | "Blue", "filled">;
	
	/**
	 * Show CTA buttons (free trial + book a call) field in *AlternatingGrid → has background → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: text_image_grid.withBackground.primary.show_cta
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	show_cta: prismic.BooleanField;
	
	/**
	 * content field in *AlternatingGrid → has background → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_image_grid.withBackground.primary.content[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	content: prismic.GroupField<Simplify<TextImageGridSliceWithBackgroundPrimaryContentItem>>;
}

/**
 * has background variation for AlternatingGrid Slice
 *
 * - **API ID**: `withBackground`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextImageGridSliceWithBackground = prismic.SharedSliceVariation<"withBackground", Simplify<TextImageGridSliceWithBackgroundPrimary>, never>;

/**
 * Slice variation for *AlternatingGrid*
 */
type TextImageGridSliceVariation = TextImageGridSliceDefault | TextImageGridSliceWithBackground

/**
 * AlternatingGrid Shared Slice
 *
 * - **API ID**: `text_image_grid`
 * - **Description**: TextImageGrid
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextImageGridSlice = prismic.SharedSlice<"text_image_grid", TextImageGridSliceVariation>;

/**
 * Primary content in *Video → Default → Primary*
 */
export interface YoutubeSliceDefaultPrimary {
	/**
	 * Background colour field in *Video → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: White
	 * - **API ID Path**: youtube.default.primary.background_colour
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	background_colour: prismic.SelectField<"White" | "Cream" | "Blue", "filled">;
	
	/**
	 * Heading field in *Video → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Optional heading shown above the video
	 * - **API ID Path**: youtube.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Video Url field in *Video → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: youtube.default.primary.video_url
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	video_url: prismic.KeyTextField;
	
	/**
	 * Placeholder Image field in *Video → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: youtube.default.primary.placeholder_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	placeholder_image: prismic.ImageField<never>;
}

/**
 * Default variation for Video Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type YoutubeSliceDefault = prismic.SharedSliceVariation<"default", Simplify<YoutubeSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Video*
 */
type YoutubeSliceVariation = YoutubeSliceDefault

/**
 * Video Shared Slice
 *
 * - **API ID**: `youtube`
 * - **Description**: Youtube
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type YoutubeSlice = prismic.SharedSlice<"youtube", YoutubeSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			ArticleDocument,
			ArticleDocumentData,
			ArticleDocumentDataSlicesSlice,
			CategoryDocument,
			CategoryDocumentData,
			CommunityDocument,
			CommunityDocumentData,
			CommunityDocumentDataSchemasItem,
			ContactDocument,
			ContactDocumentData,
			ContactDocumentDataLocationsItem,
			ContactDocumentDataSlicesSlice,
			ContactDocumentDataSchemasItem,
			EbookDocument,
			EbookDocumentData,
			EbookDocumentDataSlicesSlice,
			EventDocument,
			EventDocumentData,
			FeatureDocument,
			FeatureDocumentData,
			FeatureDocumentDataSlicesSlice,
			FeaturesDocument,
			FeaturesDocumentData,
			FeaturesDocumentDataSlicesSlice,
			FeaturesDocumentDataSchemasItem,
			HomePageDocument,
			HomePageDocumentData,
			HomePageDocumentDataHeroImagesItem,
			HomePageDocumentDataSlicesSlice,
			HomePageDocumentDataSchemasItem,
			IntegrationDocument,
			IntegrationDocumentData,
			IntegrationDocumentDataSlicesSlice,
			IntegrationsDocument,
			IntegrationsDocumentData,
			IntegrationsDocumentDataSlicesSlice,
			IntegrationsDocumentDataSchemasItem,
			NavigationDocument,
			NavigationDocumentData,
			NavigationDocumentDataLinksItem,
			OptionalExtraDocument,
			OptionalExtraDocumentData,
			PageDocument,
			PageDocumentData,
			PageDocumentDataSlicesSlice,
			PageDocumentDataSchemasItem,
			PricingDocument,
			PricingDocumentData,
			PricingDocumentDataOptionalExtrasItem,
			PricingDocumentDataSlicesSlice,
			PricingDocumentDataSchemasItem,
			ReleaseDocument,
			ReleaseDocumentData,
			ReleasesDocument,
			ReleasesDocumentData,
			ReleasesDocumentDataSlicesSlice,
			ReleasesDocumentDataSchemasItem,
			ReviewsDocument,
			ReviewsDocumentData,
			ReviewsDocumentDataSlicesSlice,
			ReviewsDocumentDataSchemasItem,
			SchemaDocument,
			SchemaDocumentData,
			SolutionsDocument,
			SolutionsDocumentData,
			SolutionsDocumentDataSlicesSlice,
			SolutionsDocumentDataSchemasItem,
			TestimonialDocument,
			TestimonialDocumentData,
			TestimonialDocumentDataSlicesSlice,
			TutoringCalculatorDocument,
			TutoringCalculatorDocumentData,
			TutoringCalculatorDocumentDataSlicesSlice,
			TutoringCalculatorDocumentDataSchemasItem,
			UsLandingDocument,
			UsLandingDocumentData,
			UsLandingDocumentDataHeroImagesItem,
			UsLandingDocumentDataSlicesSlice,
			UsLandingDocumentDataSchemasItem,
			AllDocumentTypes,
			AccordionsSlice,
			AccordionsSliceDefaultPrimaryContentItem,
			AccordionsSliceDefaultPrimary,
			AccordionsSliceVariation,
			AccordionsSliceDefault,
			ArticlesSlice,
			ArticlesSliceDefaultPrimaryArticlesItem,
			ArticlesSliceDefaultPrimary,
			ArticlesSliceArticlesByCategoryPrimary,
			ArticlesSliceVariation,
			ArticlesSliceDefault,
			ArticlesSliceArticlesByCategory,
			BodyTextSlice,
			BodyTextSliceDefaultPrimary,
			BodyTextSliceVariation,
			BodyTextSliceDefault,
			CallToActionSlice,
			CallToActionSliceDefaultPrimary,
			CallToActionSliceVariation,
			CallToActionSliceDefault,
			ComparisonTableSlice,
			ComparisonTableSliceDefaultPrimary,
			ComparisonTableSliceVariation,
			ComparisonTableSliceDefault,
			FaqsSlice,
			FaqsSliceDefaultPrimaryFaqsItem,
			FaqsSliceDefaultPrimary,
			FaqsSliceVariation,
			FaqsSliceDefault,
			HeroSlice,
			HeroSliceDefaultPrimary,
			HeroSliceSolutionHeroPrimary,
			HeroSliceVariation,
			HeroSliceDefault,
			HeroSliceSolutionHero,
			HomePricingSlice,
			HomePricingSliceDefaultPrimary,
			HomePricingSliceVariation,
			HomePricingSliceDefault,
			HomeSecuritySlice,
			HomeSecuritySliceDefaultPrimary,
			HomeSecuritySliceVariation,
			HomeSecuritySliceDefault,
			InfoBoxListSlice,
			InfoBoxListSliceDefaultPrimaryFeaturesItem,
			InfoBoxListSliceDefaultPrimary,
			InfoBoxListSliceVariation,
			InfoBoxListSliceDefault,
			LogosSlice,
			LogosSliceDefaultPrimaryLogoItem,
			LogosSliceDefaultPrimary,
			LogosSliceVariation,
			LogosSliceDefault,
			MarkdownSlice,
			MarkdownSliceDefaultPrimary,
			MarkdownSliceVariation,
			MarkdownSliceDefault,
			ReadyToGetStartedSlice,
			ReadyToGetStartedSliceDefaultPrimary,
			ReadyToGetStartedSliceVariation,
			ReadyToGetStartedSliceDefault,
			StatsSlice,
			StatsSliceDefaultPrimaryStatsItem,
			StatsSliceDefaultPrimary,
			StatsSliceVariation,
			StatsSliceDefault,
			TableSlice,
			TableSliceDefaultPrimary,
			TableSliceVariation,
			TableSliceDefault,
			TeamListSlice,
			TeamListSliceDefaultPrimaryTeamMembersItem,
			TeamListSliceDefaultPrimary,
			TeamListSliceSalesTeamPrimaryTeamMembersItem,
			TeamListSliceSalesTeamPrimary,
			TeamListSliceVariation,
			TeamListSliceDefault,
			TeamListSliceSalesTeam,
			TestimonialsSlice,
			TestimonialsSliceDefaultPrimaryTestimonialsItem,
			TestimonialsSliceDefaultPrimary,
			TestimonialsSliceVariation,
			TestimonialsSliceDefault,
			TextImageGridSlice,
			TextImageGridSliceDefaultPrimaryContentItem,
			TextImageGridSliceDefaultPrimary,
			TextImageGridSliceWithBackgroundPrimaryContentItem,
			TextImageGridSliceWithBackgroundPrimary,
			TextImageGridSliceVariation,
			TextImageGridSliceDefault,
			TextImageGridSliceWithBackground,
			YoutubeSlice,
			YoutubeSliceDefaultPrimary,
			YoutubeSliceVariation,
			YoutubeSliceDefault
		}
	}
}