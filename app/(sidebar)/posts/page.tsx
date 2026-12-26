import type { Metadata } from "next";
import { Suspense } from "react";
import { getPostMetadata } from "@/utils/content/posts";
import ArchiveClient from "./ArchiveClient";

export const metadata: Metadata = {
  title: "blog",
  description:
    "Writing by Varun Goyal on AI, drug repurposing, and whatever else he is thinking about.",
};

export const dynamic = "force-static";

const HEISENBERG_BLOG = "https://www.heisenberglabs.in/blog";

// Essays published on the Heisenberg blog, newest first. Linked rather than
// copied so search engines see one original.
const HEISENBERG_ESSAYS = [
  {
    title: "Drug repurposing has a checking problem",
    date: "2026-12-22",
    slug: "drug-repurposing-has-a-checking-problem",
    summary:
      "AI got good at maths and code because those answers can be checked. Medicine is harder. Here is how I would test a drug idea before believing it.",
  },
];

const ArchivePage = () => {
  const postMetadata = getPostMetadata();

  return (
    <>
      <section className="mb-10 text-ink dark:text-chalk">
        <h1 className="mb-3 text-sm text-ink-muted dark:text-chalk-muted">
          from the{" "}
          <a
            href={HEISENBERG_BLOG}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            heisenberg blog
          </a>
        </h1>
        {HEISENBERG_ESSAYS.map((essay) => (
          <a
            key={essay.slug}
            href={`${HEISENBERG_BLOG}/${essay.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <span className="flex items-baseline justify-between gap-4">
              <span className="group-hover:underline">{essay.title} ↗</span>
              <span className="shrink-0 text-ink-muted dark:text-chalk-muted">
                {essay.date}
              </span>
            </span>
            <span className="mt-1 block text-sm text-ink-muted dark:text-chalk-muted">
              {essay.summary}
            </span>
          </a>
        ))}
      </section>
      {postMetadata.length > 0 && (
        <Suspense fallback={null}>
          <ArchiveClient allPosts={postMetadata} />
        </Suspense>
      )}
    </>
  );
};

export default ArchivePage;
