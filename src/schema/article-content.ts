// FAQPage and ItemList schema read from a blog post's own text.
//
// Writers add FAQs and "best of" roundups as ordinary rich text, not as the
// Faqs slice, so these are found from the post's structure:
//
// - FAQs: a heading containing "Frequently asked" or "FAQ". Under it, each
//   subheading is a question and the text below it the answer. A section with
//   no subheadings instead takes each paragraph that opens in bold as a
//   question, with the rest of the paragraph and what follows as its answer.
// - Lists: a heading naming a product roundup ("Top tutoring platforms", "The
//   8 best online whiteboards", "... alternatives"), with numbered subheadings
//   under it ("1. TutorCruncher"). Tips and steps ("Top tips", "Best
//   practices") are not product lists, so they are left out.
//
// A post that doesn't follow these shapes gets no schema of that type, never
// schema built from the wrong text.

import type { Content, RichTextField } from "@prismicio/client";

import { buildFaqSchema } from "@/schema/structured-data";

type Block = RichTextField[number];

interface SliceLike {
  slice_type: string;
}

const FAQ_HEADING = /frequently asked|^faqs?\b/i;
const LIST_HEADING =
  /\b(top|best)\b.*\b(platforms?|software|tools?|apps?|whiteboards?|alternatives?)\b|\balternatives\b/i;
const NUMBERED_ITEM = /^\s*\d+[.)]\s*(.+)$/;
const QUESTION_PREFIX = /^(Q\d*\s*:|\d+[.)])\s*/i;
const ANSWER_PREFIX = /^A\s*:\s*/i;

const headingLevel = (block: Block): number | null => {
  const match = /^heading([1-6])$/.exec(block.type);
  return match ? Number(match[1]) : null;
};

const textOf = (block: Block): string =>
  "text" in block ? block.text.replace(/\s+/g, " ").trim() : "";

/** The post's text in page order: the main body, then each text slice. */
export function articleTextBlocks(
  body: RichTextField | null | undefined,
  slices: SliceLike[] | null | undefined,
): Block[] {
  return [
    ...(body ?? []),
    ...(slices ?? [])
      .filter(
        (slice): slice is Content.BodyTextSlice =>
          slice.slice_type === "body_text",
      )
      .flatMap((slice) => slice.primary?.content ?? []),
  ];
}

/** The blocks under a heading, up to the next heading at its level or above. */
function sectionUnder(blocks: Block[], index: number): Block[] {
  const level = headingLevel(blocks[index]);
  const section: Block[] = [];
  for (const block of blocks.slice(index + 1)) {
    const blockLevel = headingLevel(block);
    if (blockLevel !== null && blockLevel <= level) break;
    section.push(block);
  }
  return section;
}

export function extractFaqs(
  blocks: Block[],
): { question: string; answer: string }[] {
  const index = blocks.findIndex(
    (block) => headingLevel(block) !== null && FAQ_HEADING.test(textOf(block)),
  );
  if (index === -1) return [];

  const section = sectionUnder(blocks, index);
  const questionsAreHeadings = section.some(
    (block) => headingLevel(block) !== null,
  );
  const faqs: { question: string; answer: string }[] = [];
  const addToAnswer = (text: string): void => {
    const last = faqs[faqs.length - 1];
    if (last && text) last.answer = `${last.answer} ${text}`.trim();
  };

  for (const block of section) {
    const text = textOf(block);
    if (!text) continue;

    if (questionsAreHeadings) {
      if (headingLevel(block) !== null)
        faqs.push({ question: text, answer: "" });
      else addToAnswer(text);
      continue;
    }

    const leadingBold =
      block.type === "paragraph" &&
      block.spans.find((span) => span.type === "strong" && span.start === 0);
    if (leadingBold) {
      faqs.push({
        question: block.text.slice(0, leadingBold.end).trim(),
        answer: block.text.slice(leadingBold.end).replace(/\s+/g, " ").trim(),
      });
    } else {
      addToAnswer(text);
    }
  }

  return faqs
    .map(({ question, answer }) => ({
      question: question.replace(QUESTION_PREFIX, "").trim(),
      answer: answer.replace(ANSWER_PREFIX, "").trim(),
    }))
    .filter(({ question, answer }) => question && answer);
}

export function extractListItems(blocks: Block[]): string[] {
  return blocks.flatMap((block, index) => {
    const level = headingLevel(block);
    if (level === null || !LIST_HEADING.test(textOf(block))) return [];
    return sectionUnder(blocks, index)
      .filter((child) => headingLevel(child) === level + 1)
      .map((child) => NUMBERED_ITEM.exec(textOf(child))?.[1].trim())
      .filter((name): name is string => Boolean(name));
  });
}

export function buildItemListSchema(names: string[]) {
  if (names.length < 2) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: names.length,
    itemListElement: names.map((name, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
    })),
  };
}

/**
 * The FAQPage and ItemList a post's text supports, if any. A post that also
 * uses the Faqs slice gets its FAQPage from that slice instead, so there is
 * never a second one.
 */
export function buildArticleContentSchemas(
  body: RichTextField | null | undefined,
  slices: SliceLike[] | null | undefined,
): object[] {
  const blocks = articleTextBlocks(body, slices);
  const hasFaqsSlice = (slices ?? []).some(
    (slice) => slice.slice_type === "faqs",
  );
  return [
    hasFaqsSlice ? null : buildFaqSchema(extractFaqs(blocks)),
    buildItemListSchema(extractListItems(blocks)),
  ].filter((schema): schema is NonNullable<typeof schema> => schema !== null);
}
