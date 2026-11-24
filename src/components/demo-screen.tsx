import { DEMO, DEMO_COLOR, type DemoElement, vineStatus, type VineStatus } from "@/content/home-demo";

export function DemoMark({ n }: { n: DemoElement }) {
  return (
    <i className="ds-mark" style={{ color: DEMO_COLOR[n] }}>
      {n}
    </i>
  );
}

/** Uptake windows from the app PACE table (OSU EM 9658): Budbreak–Shoot, Bloom–Lag, Veraison–Harvest, Post. */
const PACE: Partial<Record<DemoElement, readonly [number, number, number, number]>> = {
  N: [53, 30, 5, 12],
  P: [45, 46, 1, 4],
  K: [26, 53, 21, 0],
  Zn: [16, 57, 27, 0],
  B: [45, 45, 10, 0],
};

const METER_WINDOWS = [
  { from: 1, span: 2 },
  { from: 3, span: 3 },
  { from: 6, span: 2 },
  { from: 8, span: 1 },
] as const;

export function DemoMeter({ n, fill, pending, stage }: { n: DemoElement; fill: number; pending: number; stage: number }) {
  const shares = PACE[n] ?? [0, 0, 0, 0];
  const max = Math.max(...shares);
  return (
    <div
      className="ds-meter"
      aria-hidden="true"
      style={{
        ["--c" as string]: DEMO_COLOR[n],
        ["--f" as string]: fill,
        ["--p" as string]: pending,
        ["--s" as string]: stage,
      }}
    >
      <div className="ds-m-track">
        {METER_WINDOWS.map((win, index) => {
          const share = shares[index] ?? 0;
          const alpha = share > 0 && max > 0 ? 0.05 + (0.11 * share) / max : 0;
          return (
            <span
              key={win.from}
              className="ds-m-win"
              style={{
                left: `${(win.from / 9) * 100}%`,
                width: `${(win.span / 9) * 100}%`,
                opacity: alpha,
              }}
            />
          );
        })}
      </div>
      <span className="ds-m-pend" />
      <span className="ds-m-fill" />
      <span className="ds-m-bubble" />
      <span className="ds-m-tick" />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="ds-bar">
      <span>North Block</span>
      <span className="ds-pill">Demo</span>
    </div>
  );
}

function TrackScreen() {
  const cells: { row: number; vine: number; status: VineStatus }[] = [];
  for (let row = 1; row <= DEMO.rows; row += 1) {
    for (let vine = 1; vine <= DEMO.vines; vine += 1) {
      cells.push({ row, vine, status: vineStatus(row, vine) });
    }
  }
  const tiles = [
    ["live", "Live", DEMO.totals.live],
    ["weak", "Weak", DEMO.totals.weak],
    ["dead", "Dead", DEMO.totals.dead],
    ["young", "Young", DEMO.totals.young],
  ] as const;

  return (
    <div className="ds" aria-hidden="true">
      <StatusBar />
      <div className="ds-grid">
        {cells.map((cell) => {
          const focus = cell.row === DEMO.focus.row && cell.vine === DEMO.focus.vine;
          return (
            <span key={`${cell.row}-${cell.vine}`} className={focus ? "ds-dot is-focus" : "ds-dot"}>
              {cell.status === "empty" ? null : (
                <span className={`ds-dot-fill ds-${cell.status}`} style={{ ["--row" as string]: cell.row - 1 }} />
              )}
              {focus ? <span className="ds-pulse" /> : null}
            </span>
          );
        })}
      </div>
      <div className="ds-tiles">
        {tiles.map(([status, label, total]) => (
          <div key={status} className="ds-tile">
            <b className={`ds-num ds-c-${status}`} style={{ ["--ds-end" as string]: total }}>
              <span className="ds-num-final">{total}</span>
            </b>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="ds-tray">
        <div>
          Row {DEMO.focus.row} · Vine {DEMO.focus.vine}
        </div>
        <div>
          <span className="ds-dead-word">{DEMO.focus.status}</span> · {DEMO.focus.variety}
        </div>
      </div>
    </div>
  );
}

function LabRow({ n, name, level, delay }: { n: DemoElement; name: string; level: "enough" | "Low"; delay: string }) {
  const low = level === "Low";
  return (
    <div className={low ? "ds-lab-row is-low" : "ds-lab-row"} style={{ ["--at" as string]: delay }}>
      <DemoMark n={n} />
      <span className="ds-lab-name">{name}</span>
      {low ? (
        <span className="ds-lab-low" style={{ ["--at" as string]: `calc(${delay} + 0.12s)` }}>
          <span className="ds-low-glow" />
          {level}
        </span>
      ) : (
        <span className="ds-enough">{level}</span>
      )}
    </div>
  );
}

function LabScreen() {
  return (
    <div className="ds ds-lab" aria-hidden="true">
      <StatusBar />
      <div className="ds-card ds-soil">
        <div className="ds-card-title">
          <svg className="ds-doc" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 3h7l4 4v14H7z" />
            <path d="M14 3v4h4" />
          </svg>
          Soil report
        </div>
      </div>
      <div className="ds-h" style={{ ["--at" as string]: "0.5s" }}>
        Soil says
      </div>
      <div className="ds-lab-rows">
        {DEMO.soil.map((row, index) => (
          <LabRow key={row.name} n={row.n} name={row.name} level={row.level} delay={`${0.5 + index * 0.12}s`} />
        ))}
      </div>
      <div className="ds-card ds-petiole">
        <div className="ds-card-title">
          Petiole says
          <span className="ds-stage-pill">{DEMO.petiole.when}</span>
        </div>
        <div className="ds-lab-rows">
          {DEMO.petiole.rows.map((row, index) => (
            <LabRow key={row.name} n={row.n} name={row.name} level={row.level} delay={`${2.2 + index * 0.12}s`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function DemoScreen({ kind }: { kind: "track" | "lab" | "plan" | "apply" }) {
  if (kind === "track") return <TrackScreen />;
  if (kind === "lab") return <LabScreen />;
  if (kind === "plan") return <PlanScreen />;
  return <ApplyScreen />;
}

function PlanScreen() {
  const stages = DEMO.plan.stages;
  const rows = [
    { name: "Nitrogen", delay: "0.45s" },
    { name: "Phosphorus", delay: "0.6s" },
    { name: "Potassium", delay: "0.75s" },
    { name: "Zinc", delay: "0.9s" },
    { name: "Boron", delay: "1.05s" },
  ] as const;
  return (
    <div className="ds" aria-hidden="true">
      <StatusBar />
      <div className="ds-rail">
        <div className="ds-rail-slide">
          <span className="ds-rail-gold" />
        </div>
        {stages.map((stage) => (
          <span key={stage} className="ds-stage-dot" />
        ))}
      </div>
      <div className="ds-stage-label">
        <span className="ds-stage-name ds-name-bud">{DEMO.plan.stages[1]}</span>
        <span className="ds-stage-name ds-name-shoot">{DEMO.plan.stages[2]}</span>
        <span className="ds-stage-name ds-name-bloom">{DEMO.plan.stages[3]}</span>
      </div>
      <div className="ds-plan-row" style={{ ["--at" as string]: "0.3s" }}>
        <div className="ds-plan-fold">
          <div className="ds-plan-line ds-plan-head">
            {DEMO.plan.headers.map((header) => (
              <span key={header}>{header}</span>
            ))}
          </div>
        </div>
      </div>
      {rows.map((row) => (
        <div key={row.name} className="ds-plan-row" style={{ ["--at" as string]: row.delay }}>
          <div className="ds-plan-fold">
            <div className="ds-plan-line">
              <span>{row.name}</span>
              {row.name === "Nitrogen" ? <span className="ds-plan-num">{DEMO.plan.nitrogen}</span> : null}
              {row.name === "Phosphorus" ? <span className="ds-plan-num">{DEMO.plan.phosphorus}</span> : null}
              {row.name === "Potassium" || row.name === "Zinc" ? (
                <span className="ds-low ds-plan-low" style={{ ["--at" as string]: row.delay }}>
                  Low
                </span>
              ) : null}
              {row.name === "Boron" ? <span className="ds-skip">{DEMO.plan.skip}</span> : null}
              <span />
              <span />
            </div>
            {row.name === "Potassium" || row.name === "Zinc" ? (
              <div className="ds-goodtime">{DEMO.plan.needed}</div>
            ) : null}
            {row.name === "Potassium" ? <div className="ds-source">{DEMO.plan.source}</div> : null}
            <div className="ds-plan-bar" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ApplyScreen() {
  const qty = DEMO.apply.qty.split("");
  return (
    <div className="ds" aria-hidden="true">
      <StatusBar />
      <div className="ds-methods">
        {DEMO.apply.methods.map((method) => (
          <span key={method} className={method === DEMO.apply.active ? "ds-method is-on" : "ds-method"}>
            {method}
          </span>
        ))}
      </div>
      <div className="ds-stock">
        <span>{DEMO.apply.stock.name}</span>
        <span className="ds-stock-amt">
          <b className="ds-num ds-stock-num" style={{ ["--ds-end" as string]: DEMO.apply.stock.to }}>
            <span className="ds-num-final">{DEMO.apply.stock.to}</span>
          </b>
          {DEMO.apply.stock.unit}
        </span>
      </div>
      <div className="ds-qty">
        {qty.map((char, index) => (
          <span key={`${char}-${index}`} className="ds-char" style={{ ["--at" as string]: `${0.4 + index * 0.18}s` }}>
            {char === " " ? "\u00a0" : char}
          </span>
        ))}
      </div>
      <div className="ds-add">
        <span className="ds-add-flash" />
        {DEMO.apply.add}
      </div>
      <div className="ds-budget">
        <div className="ds-plan-line">
          <span>{DEMO.apply.nutrient}</span>
          <span />
          <span />
          <span className="ds-left-cell">
            <span className="ds-left-wash" />
          </span>
        </div>
        <div className="ds-thin">
          <span className="ds-pending" />
          <span className="ds-applied" />
        </div>
      </div>
      <div className="ds-send">{DEMO.apply.send}</div>
      <div className="ds-logged">
        <svg className="ds-check" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8.5 6.2 12 13 4" />
        </svg>
        {DEMO.apply.logged}
      </div>
    </div>
  );
}
