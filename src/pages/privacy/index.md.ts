import type { APIRoute } from "astro";
import rawPrivacy from "../privacy.md?raw";
import { SITE } from "../../data/site";

function stripFrontmatter(md: string): string {
  return md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, "").trim();
}

export const GET: APIRoute = async () => {
  const body = stripFrontmatter(rawPrivacy);
  const content = `Canonical URL: ${SITE.url}/privacy/\n\n${body}\n`;
  return new Response(content, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
