// 站内文章：src/content/posts/*.md，frontmatter 见 Post。
export interface Post {
  slug: string;
  title: string;
  date: string;
  summary: string;
  source?: string;
  sourceName?: string;
  Content: any;
  headings: { depth: number; slug: string; text: string }[];
}

const modules = import.meta.glob<any>("../content/posts/*.md", { eager: true });

export const POSTS: Post[] = Object.entries(modules)
  .map(([path, m]) => ({
    slug: path.split("/").pop()!.replace(/\.md$/, ""),
    ...m.frontmatter,
    Content: m.Content,
    headings: m.getHeadings ? m.getHeadings() : [],
  }))
  .sort((a, b) => b.date.localeCompare(a.date));
