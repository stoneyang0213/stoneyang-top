// 站点信息的类型入口。数据本体在 site.json，由后台编辑；页面一律从这里 import。
import site from "./site.json";

export interface Profile {
  name: string;
  short: string;
  tagline: string;
  oneLiner: string;
  site: string;
  icp: string;
  about: string[];
}

export interface Channel {
  name: string;
  handle: string;
  link?: string;
  qr?: string;
}

export type ProductStatus = "服务中" | "在做";

export interface Product {
  slug: string;
  name: string;
  status: ProductStatus;
  summary: string;
  detail: string;
  why: string;
  link?: string;
  linkLabel?: string;
}

export interface OssTool {
  name: string;
  summary: string;
  link: string;
}

export interface EducationItem {
  name: string;
  note: string;
}

export const PROFILE: Profile = site.profile;
export const CHANNELS: Channel[] = site.channels;
export const PRODUCTS: Product[] = site.products as Product[];
export const OSS_TOOLS: OssTool[] = site.ossTools;
export const EDUCATION: EducationItem[] = site.education;
