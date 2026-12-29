import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PERSON } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "About Varun Goyal — Founding AI Engineer at Virima" },
  description:
    "Varun Goyal is a founding AI engineer at Virima in Bengaluru and an LNMIIT computer science graduate. He works on AI agents, small language models that run on a CPU, and drug-disease link prediction.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: PERSON,
};

export default function StartLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="sr-only">About Varun Goyal</h1>
      {children}
    </>
  );
}
