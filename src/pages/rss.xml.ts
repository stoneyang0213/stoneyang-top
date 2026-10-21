import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { PROFILE, ARTICLES, WEEKLY } from "@/data/works";

export function GET(context: APIContext) {
  return rss({
    title: PROFILE.name,
    description: PROFILE.oneLiner,
    site: context.site!,
    items: [
      ...ARTICLES.map(a => ({ title: a.title, link: a.link, pubDate: new Date(a.date), description: a.summary })),
      ...WEEKLY.map(w => ({ title: `Weekly 第 ${w.no} 期 · ${w.title}`, link: w.link, pubDate: new Date(w.date) })),
    ],
  });
}
