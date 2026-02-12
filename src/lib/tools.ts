import fs from "fs";
import path from "path";
import type { Tool, NicheSlug, ToolCategory } from "@/types/tool";

const toolsDirectory = path.join(process.cwd(), "src/data/tools");

export function getAllTools(): Tool[] {
  if (!fs.existsSync(toolsDirectory)) return [];
  const files = fs.readdirSync(toolsDirectory).filter((f) => f.endsWith(".json"));
  return files
    .map((file) => {
      const content = fs.readFileSync(path.join(toolsDirectory, file), "utf-8");
      return JSON.parse(content) as Tool;
    })
    .sort((a, b) => b.rating - a.rating);
}

export function getToolBySlug(slug: string): Tool | undefined {
  const filePath = path.join(toolsDirectory, `${slug}.json`);
  if (!fs.existsSync(filePath)) return undefined;
  const content = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(content) as Tool;
}

export function getToolsByNiche(niche: NicheSlug): Tool[] {
  return getAllTools().filter((tool) => tool.bestFor.includes(niche));
}

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return getAllTools().filter((tool) => tool.category === category);
}

export function getToolSlugs(): string[] {
  if (!fs.existsSync(toolsDirectory)) return [];
  return fs
    .readdirSync(toolsDirectory)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(".json", ""));
}
