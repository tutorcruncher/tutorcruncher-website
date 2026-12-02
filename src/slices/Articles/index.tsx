import * as prismic from "@prismicio/client";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import type { JSX } from "react";

import { LatestPosts } from "@/components/Posts/LatestPosts";
import { createClient } from "prismicio";
import { ArticleDocument } from "../../../prismicio-types";
import { backgroundColor } from "@/helpers/backgroundColor";

export type ArticlesProps = SliceComponentProps<Content.ArticlesSlice>;

const queryOptions = {
  orderings: {
    field: "my.article.publishDate",
    direction: "desc" as const,
  },
  page: 1,
  pageSize: 3,
  fetchLinks: "category.title",
};

const Articles = async ({
  slice,
}: ArticlesProps): Promise<JSX.Element | null> => {
  const client = createClient();
  const { variation, primary } = slice;
  const background = backgroundColor(slice.primary.background_colour);

  if (variation === "articlesByCategory") {
    // An editor can leave the category empty. Querying with an undefined id
    // makes Prismic reject the request and fails the whole build, so fall
    // back to the latest articles instead.
    const categoryFilter = prismic.isFilled.contentRelationship(
      primary.category
    )
      ? [prismic.filter.at("my.article.category", primary.category.id)]
      : [];
    const { results } = await client.getByType("article", {
      filters: categoryFilter,
      ...queryOptions,
    });

    return (
      <LatestPosts
        title={primary.heading}
        posts={results}
        showAllBtn={primary.show_all_button}
        background={background}
      />
    );
  }

  // Fetch articles by IDs or fallback to latest articles
  // Skip empty rows so an unfilled link can't put an undefined id in the query.
  const articleIds =
    primary.articles
      ?.map((item) => item.article)
      .filter(prismic.isFilled.contentRelationship)
      .map((article) => article.id) || [];
  const { results: posts } = articleIds.length
    ? await client.getByIDs(articleIds, queryOptions)
    : await client.getByType("article", queryOptions);

  return (
    <LatestPosts
      title={primary.heading}
      posts={posts as ArticleDocument<string>[]}
      showAllBtn={primary.show_all_button}
      background={background}
    />
  );
};

export default Articles;
