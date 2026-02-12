import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ArticleFrontmatter, ArticleMeta } from "@/types/content";

const contentDirectory = path.join(process.cwd(), "src/content");

export function getArticlesByDirectory(dir: string): ArticleMeta[] {
  const fullPath = path.join(contentDirectory, dir);
  if (!fs.existsSync(fullPath)) return [];

  return fs
    .readdirSync(fullPath)
    .filter((f) => f.endsWith(".mdx"))
    .map((filename) => {
      const slug = filename.replace(".mdx", "");
      const filePath = path.join(fullPath, filename);
      const source = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(source);
      const frontmatter = data as ArticleFrontmatter;

      return {
        slug,
        frontmatter,
        directory: dir,
      };
    })
    .filter((a) => !a.frontmatter.draft)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    );
}

export function getArticleSource(dir: string, slug: string): { frontmatter: ArticleFrontmatter; content: string } | null {
  const filePath = path.join(contentDirectory, dir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const source = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(source);

  return {
    frontmatter: data as ArticleFrontmatter,
    content,
  };
}

export function getAllArticles(): ArticleMeta[] {
  const dirs = ["writers", "real-estate", "agencies", "developers", "blog", "comparisons"];
  return dirs
    .flatMap((dir) => getArticlesByDirectory(dir))
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    );
}
