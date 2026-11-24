/**
 * Narrated feature films for the Features page and later in-app help.
 * One entry per tab. A clip plays once its file is listed in featureVideoReady.
 */
export type FeatureVideo = {
  tab: string;
  src: string;
  sentence: string;
};

export const featureVideos: FeatureVideo[] = [
  {
    tab: "Field",
    src: "/videos/field-web.mp4",
    sentence: "Lay out a new block and put a variety on the rows.",
  },
  {
    tab: "Stock",
    src: "/videos/stock-web.mp4",
    sentence: "Receive a product onto the shelf and file it in a cabinet.",
  },
  {
    tab: "Apply",
    src: "/videos/apply-web.mp4",
    sentence: "Send a measured amount to the block and deduct it from stock.",
  },
  {
    tab: "Plan",
    src: "/videos/plan-web.mp4",
    sentence: "See how much nitrogen the season still needs on the variety.",
  },
  {
    tab: "Data",
    src: "/videos/data-web.mp4",
    sentence: "File a finished soil report with the block's record.",
  },
];

/** src values whose files are in public/videos. */
export const featureVideoReady = new Set<string>([
  "/videos/field-web.mp4",
  "/videos/stock-web.mp4",
  "/videos/apply-web.mp4",
  "/videos/plan-web.mp4",
  "/videos/data-web.mp4",
]);

/** First-frame posters, keyed by src. Add one when a video arrives. */
export const featureVideoPoster: Record<string, string> = {
  "/videos/field-web.mp4": "/videos/field-web.jpg",
  "/videos/stock-web.mp4": "/videos/stock-web.jpg",
  "/videos/apply-web.mp4": "/videos/apply-web.jpg",
  "/videos/plan-web.mp4": "/videos/plan-web.jpg",
  "/videos/data-web.mp4": "/videos/data-web.jpg",
};
