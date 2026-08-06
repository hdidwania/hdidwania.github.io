import { defineCollection, z } from "astro:content";

const visibility = z.enum(["public", "unlisted", "hidden"]).default("public");

const shared = {
  title: z.string(),
  description: z.string(),
  publishedAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  status: z.string().optional(),
  visibility,
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  canonicalUrl: z.string().url().optional(),
};

const collectionItem = z.object({
  title: z.string(),
  description: z.string().optional(),
  url: z.string().url().optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  note: z.string().optional(),
  reference: z.string().optional(),
  referenceType: z.string().optional(),
});

const resource = z.object({
  title: z.string(),
  url: z.string().url().optional(),
  note: z.string().optional(),
  resourceType: z.string().optional(),
});

export const collections = {
  work: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      organization: z.string().optional(),
      role: z.string().optional(),
      workType: z
        .enum(["case-study", "research", "publication", "talk", "open-source"])
        .default("case-study"),
      timeline: z.string().optional(),
      confidentiality: z.string().optional(),
      externalUrl: z.string().url().optional(),
      relatedWriting: z.array(z.string()).default([]),
    }),
  }),
  projects: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      projectStatus: z.enum([
        "active",
        "incubating",
        "shipped",
        "paused",
        "archived",
      ]),
      projectType: z
        .enum([
          "product",
          "experiment",
          "infrastructure",
          "creative",
          "archive",
        ])
        .default("product"),
      startedAt: z.string().optional(),
      endedAt: z.string().optional(),
      role: z.string().optional(),
      stack: z.array(z.string()).default([]),
      repositoryUrl: z.string().url().optional(),
      demoUrl: z.string().url().optional(),
      caseStudyUrl: z.string().optional(),
      relatedNotes: z.array(z.string()).default([]),
    }),
  }),
  writing: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      type: z.enum([
        "essay",
        "technical-note",
        "musing",
        "field-note",
        "lab-note",
        "reading-note",
      ]),
      topics: z.array(z.string()).default([]),
      series: z.string().optional(),
      relatedWork: z.array(z.string()).default([]),
      relatedProjects: z.array(z.string()).default([]),
      experimentStatus: z
        .enum(["planned", "running", "completed", "inconclusive", "archived"])
        .optional(),
      hypothesis: z.string().optional(),
      method: z.string().optional(),
      result: z.string().optional(),
      repositoryUrl: z.string().url().optional(),
    }),
  }),
  concerts: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      artist: z.string(),
      date: z.coerce.date().optional(),
      venue: z.string().optional(),
      city: z.string().optional(),
      concertStatus: z
        .enum(["attended", "upcoming", "missed"])
        .default("attended"),
      photos: z.array(z.string()).default([]),
      relatedWriting: z.array(z.string()).default([]),
    }),
  }),
  books: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      author: z.string().optional(),
      readingStatus: z
        .enum(["reading", "finished", "paused", "to-read"])
        .default("to-read"),
      status: z
        .enum(["to-read", "reading", "read", "paused", "abandoned"])
        .optional(),
      startedAt: z.string().optional(),
      finishedAt: z.string().optional(),
      topics: z.array(z.string()).default([]),
      series: z.string().optional(),
      externalUrl: z.string().url().optional(),
      relatedNotes: z.array(z.string()).default([]),
    }),
  }),
  photography: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      collectionType: z
        .enum(["concert", "travel", "street", "learning"])
        .default("learning"),
      location: z.string().optional(),
      imageCount: z.number().int().nonnegative().default(0),
    }),
  }),
  now: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      building: z.array(z.string()).default([]),
      thinking: z.array(z.string()).default([]),
      learning: z.array(z.string()).default([]),
      listening: z.array(z.string()).default([]),
      reading: z.array(z.string()).default([]),
      practising: z.array(z.string()).default([]),
      lookingForward: z.array(z.string()).default([]),
    }),
  }),
  papers: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      authors: z.array(z.string()).default([]),
      venue: z.string().optional(),
      topics: z.array(z.string()).default([]),
      paperUrl: z.string().url().optional(),
      codeUrl: z.string().url().optional(),
      paperStatus: z
        .enum(["queued", "skimmed", "reading", "read", "revisiting"])
        .default("queued"),
      relatedNotes: z.array(z.string()).default([]),
    }),
  }),
  articles: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      author: z.string().optional(),
      publication: z.string().optional(),
      url: z.string().url().optional(),
      topics: z.array(z.string()).default([]),
      resourceStatus: z.string().optional(),
      relatedNotes: z.array(z.string()).default([]),
    }),
  }),
  libraryTalks: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      speaker: z.string().optional(),
      event: z.string().optional(),
      date: z.coerce.date().optional(),
      url: z.string().url().optional(),
      topics: z.array(z.string()).default([]),
      relatedNotes: z.array(z.string()).default([]),
    }),
  }),
  learningPaths: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      theme: z.string(),
      motivation: z.string().optional(),
      resources: z.array(resource).default([]),
      pathStatus: z
        .enum(["planned", "active", "paused", "complete"])
        .default("planned"),
      notes: z.string().optional(),
      relatedProjects: z.array(z.string()).default([]),
      relatedWriting: z.array(z.string()).default([]),
    }),
  }),
  bookmarks: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      url: z.string().url().optional(),
      author: z.string().optional(),
      topics: z.array(z.string()).default([]),
      bookmarkType: z
        .enum(["article", "tool", "reference", "talk", "other"])
        .default("other"),
    }),
  }),
  collections: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      collectionType: z.enum([
        "albums",
        "concerts",
        "papers",
        "books",
        "talks",
        "photographs",
        "tools",
        "other",
      ]),
      ordered: z.boolean().default(false),
      items: z.array(collectionItem).default([]),
    }),
  }),
  ideas: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      ideaType: z.enum([
        "product",
        "experiment",
        "research",
        "writing",
        "personal-system",
        "creative",
        "other",
      ]),
      ideaStatus: z
        .enum([
          "seed",
          "exploring",
          "incubating",
          "building",
          "dormant",
          "abandoned",
          "graduated",
        ])
        .default("seed"),
      createdAt: z.coerce.date().optional(),
      motivation: z.string().optional(),
      questions: z.array(z.string()).default([]),
      nextStep: z.string().optional(),
      relatedProjects: z.array(z.string()).default([]),
      relatedWriting: z.array(z.string()).default([]),
    }),
  }),
  timeline: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      date: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      timelineType: z.enum([
        "work",
        "project",
        "writing",
        "music",
        "travel",
        "personal",
        "site",
      ]),
      location: z.string().optional(),
      relatedContent: z.array(z.string()).default([]),
    }),
  }),
  albums: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      artist: z.string(),
      releaseYear: z.number().int().optional(),
      listenedAt: z.coerce.date().optional(),
      albumStatus: z
        .enum(["listening", "returning", "queued", "archived"])
        .default("queued"),
      rating: z.string().optional(),
      favouriteTracks: z.array(z.string()).default([]),
      notes: z.string().optional(),
    }),
  }),
  artists: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      name: z.string(),
      genres: z.array(z.string()).default([]),
      favouriteAlbums: z.array(z.string()).default([]),
      seenLive: z.boolean().optional(),
      notes: z.string().optional(),
      externalUrl: z.string().url().optional(),
    }),
  }),
  listening: defineCollection({
    type: "content",
    schema: z.object({
      ...shared,
      artist: z.string().optional(),
      listeningType: z
        .enum(["album", "song", "playlist", "performance"])
        .default("album"),
      startedAt: z.coerce.date().optional(),
      note: z.string().optional(),
      externalUrl: z.string().url().optional(),
    }),
  }),
};
