// 创新教育：src/content/education/<网址名>.md，frontmatter：title / note / order。
import { MOCK } from "./mock";

export interface EduItem {
  slug: string;
  title: string;
  note: string;
  order: number;
  Content: any;
}

const real = import.meta.glob<any>("../content/education/*.md", { eager: true });
const mock = MOCK ? import.meta.glob<any>("../content-mock/education/*.md", { eager: true }) : {};

const bySlug = new Map<string, EduItem>();
for (const [p, m] of [...Object.entries(real), ...Object.entries(mock)]) {
  const slug = p.split("/").pop()!.replace(/\.md$/, "");
  bySlug.set(slug, { slug, ...m.frontmatter, Content: m.Content });
}

export const EDUCATION: EduItem[] = [...bySlug.values()].sort((a, b) => a.order - b.order);
