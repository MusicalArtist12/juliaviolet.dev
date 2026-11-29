import type { Route } from "./+types/project";
import { data } from "react-router";

const projects: Record<string, MarkdownFile> = import.meta.glob('../../data/projects/*.md', { eager: true });

// loader is misleading, we're using this to validate the path
export async function loader({ params }: Route.LoaderArgs) {
  const key = `../../data/projects/${params.projectName}.md`;

  if (!projects[key]) {
    throw data("Item Not Found", { status: 404 });
  }

  return { key };
}

export default function Page({ loaderData }: Route.ComponentProps) {
    const module = projects[loaderData.key];
    const Project = module.default;
    const { metadata } = module;

    return (
        <main>
        <h1>{metadata.header.title}</h1>
        <h2>{metadata.header.subtitle}</h2>
        <h3>published: {metadata.header.publishDate}</h3>
        <Project/>
        </main>
    );
}
