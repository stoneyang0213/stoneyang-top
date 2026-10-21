import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { PROFILE } from "@/data/works";
import { ISSUES } from "@/utils/weekly";
import { POSTS } from "@/utils/posts";

export function GET(context: APIContext) {
  return rss({
    title: PROFILE.name,
    description: PROFILE.oneLiner,
    site: context.site!,
    items: [
      ...POSTS.map(a => ({ title: a.title, link: `/posts/${a.slug}`, pubDate: new Date(a.date), description: a.summary })),
      ...ISSUES.map(w => ({ title: `周刊第${w.no}期 - ${w.title}`, link: `/weekly/${w.no}`, pubDate: new Date(w.date), description: w.summary })),
    ],
  });
}
