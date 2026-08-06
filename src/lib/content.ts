import type { CollectionEntry } from "astro:content";

export type Visibility = "public" | "unlisted" | "hidden";

export function isProduction() {
  return import.meta.env.PROD;
}

export function isDraft(data: { draft?: boolean }) {
  return data.draft === true;
}

export function visibleByUrl(data: {
  draft?: boolean;
  visibility?: Visibility;
}) {
  if (data.visibility === "hidden") return !isProduction();
  if (isDraft(data)) return !isProduction();
  return true;
}

export function visibleInListings(data: {
  draft?: boolean;
  visibility?: Visibility;
}) {
  if (!visibleByUrl(data)) return false;
  if ((data.visibility ?? "public") !== "public") return false;
  return !isDraft(data) || !isProduction();
}

export function sortByDate<
  T extends { data: { publishedAt?: Date; updatedAt?: Date } },
>(items: T[]) {
  return [...items].sort((a, b) => {
    const aDate = a.data.publishedAt ?? a.data.updatedAt ?? new Date(0);
    const bDate = b.data.publishedAt ?? b.data.updatedAt ?? new Date(0);
    return bDate.valueOf() - aDate.valueOf();
  });
}

export function formatDate(date?: Date) {
  if (!date) return "Undated";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function readingTime(body = "") {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

export function collectionLabel(
  entry: CollectionEntry<"writing" | "projects" | "work">,
) {
  if (entry.collection === "writing") return "Writing";
  if (entry.collection === "projects") return "Project";
  return "Work";
}
