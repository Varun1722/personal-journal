import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "About Varun Goyal — Founding AI Engineer at Virima" },
  description:
    "Varun Goyal is a founding AI engineer at Virima in Bengaluru and an LNMIIT computer science graduate. He works on AI agents, small language models that run on a CPU, and drug-disease link prediction.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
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
  },
};

export default function StartLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
