export interface ProjectBlok {
  _uid: string;
  component: "project";
  title: string;
  description: string;
  image: { filename: string; alt?: string };
  tags: string; // comma-separated, e.g. "React, TypeScript, Tailwind CSS"
  live_url: string;
  github_url: string;
  featured: boolean;
}

export interface ProjectStory {
  id: number;
  slug: string;
  name: string;
  content: ProjectBlok;
  position: number;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

function buildUrl(path: string, params: Record<string, string>): string {
  const searchParams = new URLSearchParams(params);
  return `https://api.storyblok.com/v2/cdn/${path}?${searchParams}`;
}

export async function getFeaturedProject(): Promise<Project | null> {
  const token = process.env.STORYBLOK_API_TOKEN;

  if (!token) return null;

  const version = process.env.NODE_ENV === "development" ? "draft" : "published";

  const url = buildUrl("stories", {
    starts_with: "projects/",
    token,
    version,
    per_page: "1",
    sort_by: "position:asc",
    "filter_query[featured][is]": "true",
  });

  const res = await fetch(url, {
    next: { tags: ["projects"], revalidate: 3600 },
  });

  if (!res.ok) throw new Error(`Storyblok API error ${res.status}: ${res.statusText}`);

  const data: { stories: ProjectStory[] } = await res.json();
  const story = data.stories?.[0];
  if (!story) return null;

  return {
    id: story.id,
    slug: story.slug,
    title: story.content.title,
    description: story.content.description,
    image: story.content.image?.filename ?? "",
    tags: story.content.tags
      ? story.content.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : [],
    liveUrl: story.content.live_url || "#",
    githubUrl: story.content.github_url || "#",
    featured: true,
  };
}

export async function getProjects(): Promise<Project[]> {
  console.log('getProjects', process.env.STORYBLOK_API_TOKEN)
  const token = process.env.STORYBLOK_API_TOKEN;

  if (!token) {
    console.warn("STORYBLOK_API_TOKEN is not set — returning empty project list.");
    return [];
  }

  const version = process.env.NODE_ENV === "development" ? "draft" : "published";

  const url = buildUrl("stories", {
    starts_with: "projects/",
    token,
    version,
    per_page: "100",
    sort_by: "position:asc",
  });

  const res = await fetch(url, {
    next: {
      tags: ["projects"],
      revalidate: 3600, // ISR: revalidate every hour; overridden on-demand via webhook
    },
  });

  if (!res.ok) {
    throw new Error(`Storyblok API error ${res.status}: ${res.statusText}`);
  }

  const data: { stories: ProjectStory[] } = await res.json();

  return (data.stories ?? []).map((story) => ({
    id: story.id,
    slug: story.slug,
    title: story.content.title,
    description: story.content.description,
    image: story.content.image?.filename ?? "",
    tags: story.content.tags
      ? story.content.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : [],
    liveUrl: story.content.live_url || "#",
    githubUrl: story.content.github_url || "#",
    featured: story.content.featured ?? false,
  }));
}
