import { getFeaturedProject } from "@/lib/storyblok";
import { HomeContent } from "./HomeContent";

export default async function HomePage() {
  const featuredProject = await getFeaturedProject();
  return <HomeContent featuredProject={featuredProject} />;
}
