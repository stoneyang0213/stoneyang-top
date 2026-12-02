// 创新教育条目：src/content/education/<ideas|methods|tools|tutorials>/*.md
export type EducationCategory = "ideas" | "methods" | "tools" | "tutorials";

export interface EducationEntry {
  slug: string;
  title: string;
  summary: string;
  category: EducationCategory;
  categoryLabel: string;
  sourceTitle: string;
  sourceAuthor: string;
  sourceUrl: string;
  sourceDate?: string;
  checkedAt?: string;
  openingOpinion?: string;
  status: "draft" | "published";
  isDraft: boolean;
  Content: any;
  headings: { depth: number; slug: string; text: string }[];
}

export interface EducationCategoryGroup {
  key: EducationCategory;
  label: string;
  question: string;
  entries: EducationEntry[];
}

export const EDUCATION_CATEGORIES: {
  key: EducationCategory;
  label: string;
  question: string;
}[] = [
  { key: "ideas", label: "理念", question: "为什么这样看" },
  { key: "methods", label: "方法", question: "在家怎么试" },
  { key: "tools", label: "工具", question: "用什么完成任务" },
  { key: "tutorials", label: "教程", question: "去哪系统地学" },
];

const CATEGORY_LABEL_MAP: Record<EducationCategory, string> = {
  ideas: "理念",
  methods: "方法",
  tools: "工具",
  tutorials: "教程",
};

const modules = import.meta.glob<any>("../content/education/*/*.md", {
  eager: true,
});

const rawEntries: EducationEntry[] = Object.entries(modules)
  .map(([path, m]) => {
    const parts = path.split("/");
    const file = parts.pop()!;
    const folder = parts.pop() as EducationCategory;
    const fm = m.frontmatter ?? {};
    const category = (fm.category || folder) as EducationCategory;
    const status: "draft" | "published" =
      fm.status === "published" ? "published" : "draft";

    return {
      slug: file.replace(/\.md$/, ""),
      title: fm.title ?? file.replace(/\.md$/, ""),
      summary: fm.summary ?? "",
      category,
      categoryLabel: CATEGORY_LABEL_MAP[category] ?? category,
      sourceTitle: fm.sourceTitle ?? "",
      sourceAuthor: fm.sourceAuthor ?? "",
      sourceUrl: fm.sourceUrl ?? "",
      sourceDate: fm.sourceDate,
      checkedAt: fm.checkedAt,
      openingOpinion: fm.openingOpinion,
      status,
      isDraft: status === "draft",
      Content: m.Content,
      headings: m.getHeadings ? m.getHeadings() : [],
    };
  })
  .filter((entry) => !(import.meta.env.PROD && entry.isDraft))
  .sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));

export const ALL_EDUCATION_ENTRIES: EducationEntry[] = rawEntries;

export const EDUCATION_GROUPS: EducationCategoryGroup[] =
  EDUCATION_CATEGORIES.map((cat) => ({
    ...cat,
    entries: rawEntries.filter((e) => e.category === cat.key),
  }));
