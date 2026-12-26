import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "curius",
  description:
    "What Varun Goyal is reading: saved links on AI, LLM inference and drug discovery.",
};

export default function CuriusLayout({ children }: { children: ReactNode }) {
  return children;
}
