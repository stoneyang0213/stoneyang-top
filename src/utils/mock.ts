// 预览模式：SITE_MOCK=1 构建时，把 src/content-mock/ 里的示例内容混进来（同名以示例为准）。正式构建不受影响。
export const MOCK = process.env.SITE_MOCK === "1";
