import { getProjects } from "@/lib/storyblok";
import { ProjectsContent } from "./ProjectsContent";

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <ProjectsContent projects={projects} />;
}
