import type { APIRoute } from "astro";
import { agentMarkdown } from "@/utils/agentMarkdown";

export const GET: APIRoute = () =>
  new Response(agentMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
