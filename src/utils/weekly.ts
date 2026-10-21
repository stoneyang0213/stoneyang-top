// 周刊：src/content/weekly/<期号>.md，frontmatter 见 Issue。
import { MOCK } from "./mock";

export interface Issue {
  no: number;
  title: string;
  date: string;
  cover?: string;
  /** 封面下的一行小字（图注） */
  caption?: string;
  summary: string;
  Content: any;
}

const real = import.meta.glob<any>("../content/weekly/*.md", { eager: true });
const mock = MOCK ? import.meta.glob<any>("../content-mock/weekly/*.md", { eager: true }) : {};

const byNo = new Map<number, Issue>();
for (const m of [...Object.values(real), ...Object.values(mock)]) byNo.set(m.frontmatter.no, { ...m.frontmatter, Content: m.Content });

export const ISSUES: Issue[] = [...byNo.values()].sort((a, b) => b.no - a.no);
