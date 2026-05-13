import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "content");

export interface ProjectMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
}

export interface WritingMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
}

export function getProjects(): ProjectMeta[] {
  const dir = path.join(contentDir, "projects");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data } = matter(raw);
      return { slug, ...data } as ProjectMeta;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getWritings(): WritingMeta[] {
  const dir = path.join(contentDir, "writing");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data } = matter(raw);
      return { slug, ...data } as WritingMeta;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getProjectContent(slug: string): {
  meta: ProjectMeta;
  content: string;
} {
  const file = path.join(contentDir, "projects", `${slug}.mdx`);
  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = matter(raw);
  return { meta: data as ProjectMeta, content };
}

export function getWritingContent(slug: string): {
  meta: WritingMeta;
  content: string;
} {
  const file = path.join(contentDir, "writing", `${slug}.mdx`);
  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = matter(raw);
  return { meta: data as WritingMeta, content };
}

export function getAllProjectSlugs(): string[] {
  const dir = path.join(contentDir, "projects");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllWritingSlugs(): string[] {
  const dir = path.join(contentDir, "writing");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}
