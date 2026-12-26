import { Metadata } from "next";
import Link from "next/link";
import { readMarkdownFile } from "@/utils/content/markdown";
import MarkdownContent from "@/components/posts/MarkdownContent";
import { PROJECTS_MD } from "@/config/paths";

export const metadata: Metadata = {
  title: "AI, LLM & drug repurposing projects",
  description:
    "Projects and research by Varun Goyal: Heisenberg, drug repurposing with knowledge graphs, small language models that run on a CPU, voice agents, and football player re-identification.",
};

export const dynamic = "force-static";

type Project = {
  name: string;
  when: string;
  field: string;
  description: string;
  links?: { text: string; href: string }[];
};

const SELECTED: Project[] = [
  {
    name: "Heisenberg",
    when: "2026",
    field: "drug repurposing",
    description:
      "Name a disease. It reads the studies and trials, ranks existing drugs, then checks up to 100 of them down to a shortlist of ten for a researcher to review. A working prototype.",
    links: [
      { text: "try it", href: "https://www.heisenberglabs.in" },
      {
        text: "essay",
        href: "https://www.heisenberglabs.in/blog/drug-repurposing-has-a-checking-problem",
      },
    ],
  },
  {
    name: "small-neptune",
    when: "in progress",
    field: "language models",
    description:
      "A 100M-parameter language model in a file under 100 MB, meant to run on a plain CPU with no GPU.",
  },
  {
    name: "voice-M.D.",
    when: "2025",
    field: "voice agents",
    description:
      "A voice assistant for a pharmacy: ask about a drug, place an order, or check its status over the phone.",
    links: [
      {
        text: "code",
        href: "https://github.com/Varun1722/Pharmacy-Voice-Agent",
      },
    ],
  },
  {
    name: "small-GPT",
    when: "2025",
    field: "language models",
    description:
      "A small GPT written from scratch in PyTorch, from self-attention and transformer blocks to sampling.",
    links: [
      { text: "code", href: "https://github.com/Varun1722/super-miniGPT" },
    ],
  },
  {
    name: "pep-guardiola-system",
    when: "2025",
    field: "computer vision",
    description:
      "Football match analysis that recognises the same player again after he is hidden or leaves the frame.",
    links: [
      {
        text: "report",
        href: "https://www.notion.so/Player-Re-Identification-in-Soccer-22ba64b5946080959b56e6e10f968b7b",
      },
      { text: "code", href: "https://github.com/Varun1722/Player-ReID" },
    ],
  },
];

const RESEARCH: Project[] = [
  {
    name: "drug repurposing using knowledge graphs",
    when: "ongoing",
    field: "link prediction",
    description:
      "Improving link prediction between drugs and diseases, to find new uses for existing drugs. I started this as a research student at LNMIIT, advised by Dr. Abhijit Adhikari.",
  },
];

const ProjectList = ({ projects }: { projects: Project[] }) =>
  projects.map((project) => (
    <section
      key={project.name}
      className="grid gap-x-6 gap-y-1 border-t border-rule py-5 dark:border-night-rule sm:grid-cols-[7rem_1fr]"
    >
      <div className="pt-0.5 text-sm text-ink-muted dark:text-chalk-muted">
        {project.when}
        <br />
        {project.field}
      </div>
      <div>
        <h3 className="mt-0 mb-1">{project.name}</h3>
        <p className="mt-0 mb-0">{project.description}</p>
        {project.links && (
          <div className="mt-2 flex gap-4 text-sm">
            {project.links.map(({ text, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${text}: ${project.name}`}
              >
                {text}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  ));

const ProjectsPage = () => {
  const { content } = readMarkdownFile(PROJECTS_MD);

  return (
    <article className="prose">
      <h1>projects & research</h1>
      <p>
        things i build outside my <Link href="/work">work</Link>.
      </p>
      <h2>selected projects</h2>
      <ProjectList projects={SELECTED} />
      <h2>research</h2>
      <ProjectList projects={RESEARCH} />
      <MarkdownContent content={content} />
    </article>
  );
};

export default ProjectsPage;
