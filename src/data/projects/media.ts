import type { Project } from "./types";

export function projectMedia(p: Project) {
  const base = "/products/" + p.id + "/";
  const index = p.coverIndex ?? 0;
  const cover = base + (p.gallery?.length ? index + ".webp" : "cover.webp");
  return {
    cover,
    card: p.cardImage
      ? base + p.cardImage
      : p.gallery?.length
        ? base + index + "-small.webp"
        : cover,
    social: p.socialImage ? base + p.socialImage : cover,
  };
}
export function phoneImage(p: Project, index: number, compact = false) {
  return (
    "/products/" + p.id + "/mobile/" + (compact && p.mobileCard ? p.mobileCard : index + ".webp")
  );
}
