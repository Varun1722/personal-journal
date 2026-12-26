import { Metadata } from "next";
import { readMarkdownFile } from "@/utils/content/markdown";
import MarkdownContent from "@/components/posts/MarkdownContent";
import { PROJECTS_MD } from "@/config/paths";

export const metadata: Metadata = {
  title: "AI, LLM & drug repurposing projects",
  description:
    "Projects and work by Varun Goyal: Heisenberg for drug repurposing, small language models built from scratch, text-to-SQL and agent evals at Virima, voice agents, and player re-identification.",
};

export const dynamic = "force-static";

const ProjectsPage = () => {
  const { content } = readMarkdownFile(PROJECTS_MD);

  return (
    <div>
      <article className="prose">
        <MarkdownContent content={content} />
      </article>
    </div>
  );
};

export default ProjectsPage;
