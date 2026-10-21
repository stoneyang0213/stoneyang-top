// 周刊：src/content/weekly/<期号>.md，frontmatter 见 Issue。cover 放 public/weekly/ 下。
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

const modules = import.meta.glob<any>("../content/weekly/*.md", { eager: true });

export const ISSUES: Issue[] = Object.values(modules)
  .map(m => ({ ...m.frontmatter, Content: m.Content }))
  .sort((a, b) => b.no - a.no);
