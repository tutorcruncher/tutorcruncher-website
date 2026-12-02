import * as prismic from "@prismicio/client";

import { Metadata } from "next/types";

import { formatMetaData } from "@/helpers/metaData";
import ArticlesLayout from "@/layouts/articles";
import { fetchArticles } from "@/lib/prismic/articles";
import { createClient } from "prismicio";

// Search results are thin, near-duplicate listings, so keep them out of the
// index; the description is a fallback for anywhere the URL is still shown.
export async function generateMetadata(): Promise<Metadata> {
  return formatMetaData(
    "Search the Blog | TutorCruncher",
    "Search the TutorCruncher blog for guides and advice on running, marketing and growing a tutoring business.",
    "https://tutorcruncher.com/blog/search",
    true,
  );
}

const BlogListPage = async ({ searchParams }) => {
  const { query, category } = searchParams;
  const client = createClient();
  const filters = [];

  if (query) {
    filters.push(prismic.filter.fulltext("my.article.title", query));
  }

  if (category) {
    const { id: categoryId } = await client.getByUID("category", category);
    filters.push(prismic.filter.at("my.article.category", categoryId));
  }

  const posts = await fetchArticles(filters);

  if (!posts) return <p>No results found</p>;

  const intro = query
    ? `Showing ${posts.length} results for search term: ${query}`
    : null;
  return (
    <>
      <ArticlesLayout intro={intro} posts={posts} category={category} />
    </>
  );
};
export default BlogListPage;
