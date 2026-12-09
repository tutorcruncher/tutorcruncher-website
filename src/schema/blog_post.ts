import { ArticlePage, DEFAULT_AUTHOR } from "@/lib/prismic/format/article";
import { buildArticleContentSchemas } from "@/schema/article-content";

export const generateArticleSchema = (article: ArticlePage) => {
  const { content } = article;

  const SITE_ROOT = "https://tutorcruncher.com";
  const defaultImageUrl = `${SITE_ROOT}/assets/publisher_logo.webp`;
  const url = `${SITE_ROOT}${content.url}`;

  const image = {
    "@type": "ImageObject",
    width: 300,
    height: 300,
    url: content.featuredImageUrl || `${SITE_ROOT}/${defaultImageUrl}`,
  };

  const dateCreated = content.createdDate;
  const datePublished = content.publishedDate;
  const dateModified = content.updatedDate;

  const publisherLogo = {
    "@type": "ImageObject",
    url: `${SITE_ROOT}/assets/publisher_logo.webp`,
    height: 60,
    width: 600,
  };

  const articleSchema = {
    "@context": "http://schema.org",
    "@type": "Article",
    image,
    url: url,
    dateCreated: new Date(dateCreated).toISOString(),
    datePublished: new Date(datePublished).toISOString(),
    dateModified: new Date(dateModified).toISOString(),
    headline: content.title,
    name: content.title,
    thumbnailUrl: image.url,
    author: {
      // Named authors are people; the fallback byline is the company itself.
      "@type": content.author === DEFAULT_AUTHOR ? "Organization" : "Person",
      name: content.author,
    },
    creator: [content.author],
    publisher: {
      "@type": "Organization",
      name: "TutorCruncher",
      url: SITE_ROOT,
      logo: publisherLogo,
    },
    mainEntityOfPage: url,
  };

  const schemas = [
    articleSchema,
    ...buildArticleContentSchemas(content.body, content.slices),
  ];

  // Escape "<" so post text can never close the <script> tag it is placed in.
  return JSON.stringify(schemas, null, 2).replace(/</g, "\\u003c");
};
