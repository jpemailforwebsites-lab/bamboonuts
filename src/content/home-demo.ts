export const DEMO_STARTS = [0, 1200, 3100, 5000, 8000, 11000, 14000, 17000, 20000, 23000, 26000];
export const DEMO_LOOP = 29000;
export const DEMO_CYCLE = 29900;
export const HOLD_MS = 3000;
export const FADE_MS = 900;
export const PRESS_MS = 400;

export const scenes = [
  {
    id: "track",
    frames: [
      { src: "/demo/1-track/a-select-block.webp", alt: "Select a block", at: [70, 90] },
      { src: "/demo/1-track/b-240-live.webp", alt: "The 240 mark is live", at: [70, 90] },
      { src: "/demo/1-track/c-flag-walk.webp", alt: "Flag walk", at: [56, 84] },
    ],
  },
  {
    id: "lab",
    frames: [
      { src: "/demo/2-lab/01.webp", alt: "Plan asks for your petiole test", at: [82, 40] },
      { src: "/demo/2-lab/03.webp", alt: "Add the lab report", at: [34, 54] },
      { src: "/demo/2-lab/06.webp", alt: "Potassium reads Low", at: [40, 46] },
    ],
  },
  {
    id: "plan",
    frames: [
      { src: "/demo/3-plan/01.webp", alt: "Your season budget", at: [84, 74] },
      { src: "/demo/3-plan/06.webp", alt: "Petiole outranks soil", at: [42, 46] },
      { src: "/demo/3-plan/07.webp", alt: "Potassium set to 100 lb/ac", at: [62, 90] },
    ],
  },
  {
    id: "apply",
    frames: [
      { src: "/demo/4-apply/01.webp", alt: "Apply at the right stage", at: [55, 56] },
      { src: "/demo/4-apply/04.webp", alt: "Send it to the field", at: [72, 76] },
    ],
  },
] as const;

// Illustrative demo values from app test data; not real results.
export const DEMO_COLOR = {
  N: "#3E9A62",
  P: "#E07A3A",
  K: "#7B61C9",
  Ca: "#C4A46A",
  Mg: "#7FA36B",
  S: "#E0B84C",
  Zn: "#4C8FE8",
  B: "#9A6BD0",
  Mn: "#C47A8A",
  Fe: "#C45A4A",
  Cu: "#D08A4C",
} as const;

export const MACRO = ["N", "P", "K", "Ca", "Mg", "S"] as const;
export const MICRO = ["Zn", "B", "Mn", "Fe", "Cu"] as const;

export type DemoElement = keyof typeof DEMO_COLOR;

export const DEMO = {
  rows: 12,
  vines: 20,
  young: { rows: [3, 4], vines: [1, 8] },
  dead: [
    [1, 4],
    [1, 16],
    [2, 20],
    [5, 11],
    [6, 3],
    [7, 12],
    [8, 7],
    [9, 15],
    [10, 9],
    [12, 19],
  ],
  weak: [
    [2, 6],
    [6, 17],
    [9, 5],
    [11, 13],
  ],
  empty: [
    [11, 2],
    [12, 8],
  ],
  focus: { row: 7, vine: 12, status: "Dead", variety: "Cabernet" },
  totals: { live: 208, weak: 4, dead: 10, young: 16 },
  soil: [
    { n: "P", name: "Phosphorus", level: "enough" },
    { n: "K", name: "Potassium", level: "enough" },
    { n: "Zn", name: "Zinc", level: "Low" },
  ],
  petiole: {
    when: "Bloom",
    rows: [
      { n: "N", name: "Nitrogen", level: "enough" },
      { n: "K", name: "Potassium", level: "enough" },
    ],
  },
  plan: {
    stages: ["Dormant", "Budbreak", "Shoot", "Bloom", "Set", "Lag", "Veraison", "Harvest", "Post"],
    start: "Budbreak",
    headers: ["SEASON", "PLANNED", "APPLIED", "LEFT"],
    nitrogen: "11.2",
    phosphorus: "2.4",
    needed: "Needed · Good time",
    skip: "Skip",
    source: "Crop says",
  },
  apply: {
    methods: ["Fertigation", "Broadcast", "Foliar"],
    active: "Fertigation",
    stock: { name: "Calcium nitrate", from: 200, to: 180, unit: "lb" },
    qty: "20 lb",
    nutrient: "Nitrogen",
    add: "Add to mix",
    send: "Send to…",
    logged: "Logged",
  },
} as const;

export type VineStatus = "live" | "dead" | "young" | "weak" | "empty";

function hasPair(list: readonly (readonly number[])[], row: number, vine: number) {
  return list.some(([r, v]) => r === row && v === vine);
}

export function vineStatus(row: number, vine: number): VineStatus {
  const young = DEMO.young;
  if (row >= young.rows[0] && row <= young.rows[1] && vine >= young.vines[0] && vine <= young.vines[1]) {
    return "young";
  }
  if (hasPair(DEMO.dead, row, vine)) return "dead";
  if (hasPair(DEMO.weak, row, vine)) return "weak";
  if (hasPair(DEMO.empty, row, vine)) return "empty";
  return "live";
}
