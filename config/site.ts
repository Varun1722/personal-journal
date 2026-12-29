const VERCEL_URL = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : undefined;

// Set NEXT_PUBLIC_ROOT_URL once a custom domain is connected. Until then,
// Vercel's deployment URL keeps canonical URLs, OG images, and sitemaps public.
export const SITE_URL =
  process.env.NEXT_PUBLIC_ROOT_URL ?? VERCEL_URL ?? "http://localhost:3000";
export const SITE_NAME = "Varun Goyal";
export const SITE_DESCRIPTION =
  "Varun Goyal is a founding AI engineer at Virima in Bengaluru. He builds LLM agents, guardrails and evals, trains small language models, and works on drug repurposing.";

// schema.org Person. Several AI engineers share this name, so the home page and
// /start both say which one this is.
export const PERSON = {
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  jobTitle: "Founding AI Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Virima Technologies",
    url: "https://virima.com/",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "The LNM Institute of Information Technology",
  },
  homeLocation: { "@type": "City", name: "Bengaluru, India" },
  knowsAbout: [
    "AI agents",
    "LLM evaluation",
    "Text-to-SQL",
    "Training small language models",
    "Drug repurposing",
  ],
  sameAs: [
    "https://www.linkedin.com/in/varun-goyal17/",
    "https://github.com/Varun1722",
    "https://x.com/Neptunevg",
    "https://substack.com/@neptune17",
    "https://curius.app/varun-goyal",
  ],
};
