import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { siteConfig } from "@/config/site";
import { siteFeatures } from "@/config/features";
import { visibleInListings, sortByDate } from "@/lib/content";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const writing = siteFeatures.minimalLaunch
    ? []
    : sortByDate(
        (await getCollection("writing")).filter((entry) =>
          visibleInListings(entry.data),
        ),
      );
  return rss({
    title: siteConfig.name,
    description: siteConfig.description,
    site: context.site ?? siteConfig.siteUrl,
    items: writing.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.publishedAt,
      link: `/writing/${entry.slug}/`,
    })),
  });
}
