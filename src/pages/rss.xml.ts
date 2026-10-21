import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { PROFILE, WEEKLY } from "@/data/works";
import { POSTS } from "@/utils/posts";

export function GET(context: APIContext) {
  return rss({
    title: PROFILE.name,
    description: PROFILE.oneLiner,
    site: context.site!,
    items: [
      ...POSTS.map(a => ({ title: a.title, link: `/posts/${a.slug}`, pubDate: new Date(a.date), description: a.summary })),
      ...WEEKLY.map(w => ({ title: `周刊第 ${w.no} 期 · ${w.title}`, link: w.link, pubDate: new Date(w.date) })),
    ],
  });
}
