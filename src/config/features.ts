export const siteFeatures = {
  minimalLaunch: true,
  work: true,
  projects: true,
  writing: true,
  life: true,
  studio: true,
  library: true,
  collections: true,
  ideas: true,
  timeline: true,
  research: true,
  publications: true,
  talks: true,
  openSource: true,
  essays: true,
  technicalNotes: true,
  musings: true,
  fieldNotes: true,
  readingNotes: true,
  labNotes: true,
  music: true,
  concerts: true,
  guitar: true,
  albums: true,
  artists: true,
  listening: true,
  playlists: true,
  musicEquipment: true,
  books: true,
  papers: true,
  articles: true,
  libraryTalks: true,
  learningPaths: true,
  bookmarks: true,
  photography: true,
  places: true,
  fitness: true,
  spaces: true,
  objects: true,
  personalSystems: true,
  now: true,
  uses: true,
  principles: true,
  contact: true,
  search: true,
  rss: true,
  archive: true,
  homeStudioPreview: true,
  homeLibraryPreview: false,
  homeCollectionsPreview: true,
  homeTimelinePreview: true,
  themeSwitcher: true,
} as const;

export type FeatureKey = keyof typeof siteFeatures;

export const minimalPublicPaths = ["/", "/work/", "/about/"] as const;

export function isMinimalPublicPath(path: string) {
  const normalizedPath = path.endsWith("/") ? path : `${path}/`;
  return minimalPublicPaths.some((publicPath) => publicPath === normalizedPath);
}

export function featureEnabled(feature?: FeatureKey) {
  if (siteFeatures.minimalLaunch && feature && feature !== "themeSwitcher")
    return false;
  return feature ? siteFeatures[feature] : true;
}

export function exposePublicIndexes() {
  return !siteFeatures.minimalLaunch;
}
