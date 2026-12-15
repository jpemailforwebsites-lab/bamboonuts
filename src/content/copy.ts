/**
 * All user-facing text lives in this file.
 * Translate the site (Spanish next) by editing strings here — not in components.
 *
 * APP_URL   — the "Start free" button.
 * VIDEO_URL — home overview film.
 * Screenshots are the real app images in /screens/.
 */

export const APP_URL = "https://tigernuts.grok.me";

/** Home-page overview film. */
export const VIDEO_URL = "/videos/season-overview.mp4";
export const VIDEO_POSTER = "/videos/season-overview.jpg";

/** Contact page. Replace when a real address exists. */
export const CONTACT_EMAIL = "email@example.com";

export const copy = {
  siteName: "Don Vinote",
  nav: {
    primary: "Primary",
    skip: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "Home",
    features: "Features",
    howTo: "How to use",
    pricing: "Pricing",
    contact: "Contact",
  },
  actions: {
    openApp: "Start free",
    opensNewTab: "(opens in a new tab)",
  },
  footer: {
    copyright: "© 2026 Don Vinote",
    languages: "English first · Spanish next",
  },
  pages: {
    home: {
      title: "Don Vinote",
      description:
        "Don Vinote reads your soil and petiole tests, tracks every vine, and tells you what your vineyard needs now.",
    },
    features: {
      title: "Features · Don Vinote",
      description:
        "Short videos of real tasks in the app. Each one takes under a minute.",
    },
    howTo: {
      title: "App training · Don Vinote",
      description:
        "Short films for setting up a field, walking vines, reading the plan, and sending an application.",
    },
    pricing: {
      title: "Pricing · Don Vinote",
      description: "Don Vinote plans are not priced yet.",
    },
    contact: {
      title: "Contact · Don Vinote",
      description: "Write to Don Vinote about your vineyard.",
    },
  },
  home: {
    logoAlt: "Don Vinote",
    eyebrow: "Vineyard nutrition program",
    headline: "Your soil, your numbers, your decision.",
    lede: "Reads your soil and petiole tests and builds the season's nutrient budget, vine by vine.",
    workEyebrow: "The work",
    vineyardEyebrow: "In the vineyard",
    filmCaption: "A narrated season walkthrough, about two minutes.",
    highlightsTitle: "What it does",
    highlights: [
      {
        title: "Vine by vine",
        text: "Every row and vine, with dead vines, replants, varietals, and valves.",
        src: "/screens/screen_7.jpg",
        alt: "Vine map of a block, rows numbered, live vines green and a patch of dead vines red.",
      },
      {
        title: "Each stage",
        text: "What is due now, what to check at this stage, and what can wait.",
        src: "/screens/screen_100.jpg",
        alt: "Season plan for wine grapes, with nutrient rows and a step back to the Shoot stage.",
      },
      {
        title: "Before you spray",
        text: "Limits, such as the boron cap, are flagged before the send goes out.",
        src: "/screens/screen_132.jpg",
        alt: "Apply screen warning that a boron send is past the limit, with the mix still in the tank.",
      },
      {
        title: "The home board",
        text: "Vines, projects, and what is open today, on one board.",
        src: "/screens/screen_160.jpg",
        alt: "Home board for a vineyard block, with vine counts and a project on the board.",
      },
    ],
    allFeatures: "All features",
    actionTitle: "See Don Vinote in action",
    closeTitle: "The numbers are ready when you are.",
    closeBody: "Start free and build your plan from your own soil, vines, and stock.",
    /** Home demo. Titles, lines, and chips are taken from storyboard.md — no extra numbers. */
    demo: {
      stepsLabel: "Steps",
      steps: [
        {
          id: "track",
          title: "Track your vineyard",
          tab: "1 Track",
          line: "Start a field, box-select the vine grid, and mark 240 live.",
          chips: ["New field", "12 × 20", "Mark 240", "Home board"],
        },
        {
          id: "lab",
          title: "Upload your lab tests",
          tab: "2 Lab tests",
          line: "Enter the bloom petiole sample and save the typed result.",
          chips: ["Bloom petiole", "K 0.8%", "Review results", "Potassium Low"],
        },
        {
          id: "plan",
          title: "Build your plan",
          tab: "3 Plan",
          line: "Yield sets 24 lb/ac, then the petiole sets 100 lb/ac.",
          chips: ["24 lb/ac", "0 lb/ac", "100 lb/ac", "WSU low end"],
        },
        {
          id: "apply",
          title: "Apply on a paced schedule",
          tab: "4 Apply",
          line: "Apply follows the petiole budget.",
          chips: ["Bloom Now", "Add to mix", "Send to Cabernet", "−20.0 lb"],
        },
      ],
    },
  },
  features: {
    eyebrow: "The work in the vineyard",
    title: "Features",
    lede: "Short videos of real tasks in the app. Each one takes under a minute.",
    items: [
      {
        title: "Vine-by-vine map",
        lead: "Every row and vine is on the map.",
        detail: "Dead vines and replants are marked, and varietal and valve overlays turn on when you need them.",
        src: "/screens/screen_7.jpg",
        alt: "Vine map of a block, rows numbered, live vines green and a patch of dead vines red.",
      },
      {
        title: "Your plan for each stage",
        lead: "The plan tells you what is due now, what to check at this stage, and what can wait.",
        detail: "Move a block from one stage to the next, such as Bloom, and Plan, Apply, and Data stay with it.",
        src: "/screens/screen_100.jpg",
        alt: "Season plan for wine grapes, with nutrient rows and a step back to the Shoot stage.",
      },
      {
        title: "Smart warnings",
        lead: "Before you spray, the app flags a limit — the boron cap, for example.",
        detail: "It tells you when a send should be split, and it marks caution near flowering.",
        src: "/screens/screen_132.jpg",
        alt: "Apply screen warning that a boron send is past the limit, with the mix still in the tank.",
      },
      {
        title: "One-tap sends",
        lead: "Send fertigation, foliar, and broadcast applications from one mix.",
        detail: "Stock is deducted once, when the send goes out.",
        src: "/screens/screen_142.jpg",
        alt: "Stock mix loaded and ready to send to the whole field.",
      },
      {
        title: "Water by valve",
        lead: "See each valve’s water, and the varietals on that valve.",
        detail: "The vine card names the valve it sits on, so the water and the vine stay together.",
        src: "/screens/screen_75.jpg",
        alt: "Vine card for a dead vine, naming its varietal and valve, with water tools below.",
      },
      {
        title: "Everything logged",
        lead: "Every send, labor hour, and issue is written down.",
        detail: "They show on the Data log and on the Home board.",
        src: "/screens/screen_25.jpg",
        alt: "Home board with vineyard projects, posted hours, and an open replant issue.",
      },
    ],
  },
  howTo: {
    eyebrow: "Training films",
    title: "App training",
    seasonTitle: "Season walkthrough",
    videos: [
      {
        id: "01-first-field",
        title: "01 Your first field",
        src: "/videos/01-first-field.mp4",
        poster: "/videos/01-first-field.jpg",
      },
      {
        id: "02-advanced-field",
        title: "02 Advanced field setup",
        src: "/videos/02-advanced-field.mp4",
        poster: "/videos/02-advanced-field.jpg",
      },
      {
        id: "03-plan",
        title: "03 The plan",
        src: "/videos/03-plan.mp4",
        poster: "/videos/03-plan.jpg",
      },
      {
        id: "04-stock",
        title: "04 Stock",
        src: "/videos/04-stock.mp4",
        poster: "/videos/04-stock.jpg",
      },
      {
        id: "05-apply",
        title: "05 Apply",
        src: "/videos/05-apply.mp4",
        poster: "/videos/05-apply.jpg",
      },
      {
        id: "06-labor",
        title: "06 Labor",
        src: "/videos/06-labor.mp4",
        poster: "/videos/06-labor.jpg",
      },
      {
        id: "07-season-walkthrough",
        title: "07 Season walkthrough",
        src: "/videos/07-season-walkthrough.mp4",
        poster: "/videos/07-season-walkthrough.jpg",
      },
    ],
  },
  pricing: {
    eyebrow: "Plans",
    badge: "Placeholder",
    title: "Pricing",
    lede: "Prices are not set. Each column below is a placeholder.",
    plans: [
      { id: "plan-1", name: "Plan name TBD", price: "Price coming soon" },
      { id: "plan-2", name: "Plan name TBD", price: "Price coming soon" },
      { id: "plan-3", name: "Plan name TBD", price: "Price coming soon" },
    ],
    note: "Names, prices, and what each plan includes will be added here.",
  },
  contact: {
    title: "Contact",
    lede: "Questions, or want to see it on your vineyard? We'll get back to you.",
    name: "Name",
    email: "Email",
    acres: "Acres",
    question: "Question",
    walkthrough: "Walkthrough request",
    when: "Preferred day and time",
    send: "Send",
    thanks: "Thanks, we'll be in touch.",
    bookTitle: "Book a 15-minute walkthrough",
    bookBody: "Running a bigger vineyard (Estate or Grand Cru)? Let's walk through it together first.",
    bookButton: "Book a walkthrough",
  },
  notFound: {
    title: "This page is not here",
    body: "The link may be old. The rest of the site is.",
    home: "Back to home",
  },
} as const;

/**
 * Hidden pages stay in the codebase.
 * Set SHOW_HOW_TO to true to put "How to use" back in the nav
 * and stop /how-to from redirecting to Home.
 */
export const SHOW_HOW_TO = false;

export const nav = [
  { to: "/", label: copy.nav.home },
  { to: "/features", label: copy.nav.features },
  // Disabled. Restore by setting SHOW_HOW_TO to true.
  ...(SHOW_HOW_TO ? [{ to: "/how-to" as const, label: copy.nav.howTo }] : []),
  { to: "/pricing", label: copy.nav.pricing },
  { to: "/contact", label: copy.nav.contact },
] as const;
