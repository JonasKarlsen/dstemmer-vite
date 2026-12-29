export type SitePage = "home" | "media" | "about";

export function sitePath(path: string, page: SitePage): string {
  const relativeRoot = page === "home" ? "./" : "../";
  return `${relativeRoot}${path.replace(/^\.\//, "")}`;
}
