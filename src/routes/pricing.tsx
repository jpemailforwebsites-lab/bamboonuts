import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { StartFreeBand } from "@/components/start-free-band";
import { copy } from "@/content/copy";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: copy.pages.pricing.title },
      {
        name: "description",
        content:
          "Upload finished petiole and soil lab reports from any lab. Insight unlocks the full nutrient plan on the Apply and Plan tabs.",
      },
    ],
  }),
  component: PricingPage,
});

function PlanFold({
  badge,
  name,
  price,
  unit,
  children,
}: {
  badge: string;
  name: string;
  price: string;
  unit: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <article className={open ? "plans-card plans-fold is-open" : "plans-card plans-fold"}>
      <button
        type="button"
        className="plans-fold-btn"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="plans-pill">{badge}</span>
        <span className="plans-fold-name">{name}</span>
        <span className="plans-price">
          {price} <span>{unit}</span>
        </span>
        <span className="plans-chevron" aria-hidden="true" />
      </button>
      <div className="plans-fold-panel">
        <div>{children}</div>
      </div>
    </article>
  );
}

function PricingPage() {
  return (
    <main id="content">
      <section className="section plans">
        <div className="wrap">
          <header className="plans-hero">
            <p className="eyebrow">Don Vinote · Insight</p>
            <h1>
              Your lab reports, <br className="plans-break" />
              turned into a <span className="plans-gold">full nutrient plan.</span>
            </h1>
            <p className="plans-lead">
              Upload finished petiole and soil lab reports from any lab. Don Vinote reads them, and Insight unlocks the full nutrient plan on the Apply and Plan tabs: every nutrient, by growth stage, per varietal.
            </p>
            <p className="plans-callout">
              We read finished lab reports. <span className="plans-gold">We don’t sample or test.</span>
            </p>
          </header>

          <article className="plans-card plans-insight">
            <div className="plans-badges">
              <span className="plans-pill">Full nutrient plan</span>
              <span className="plans-pill">Up to 25 acres</span>
            </div>
            <div className="plans-row plans-row-stack plans-insight-head">
              <div className="plans-insight-copy">
                <h2>Insight</h2>
                <p className="plans-deal">Launch deal: $360 for your first year (yearly, no auto-renew)</p>
              </div>
              <div className="plans-price-block">
                <p className="plans-price plans-price-lg">
                  $49 <span>/month in season</span>
                </p>
                <p className="plans-hold-line">Off-season hold: $19/month</p>
                <p className="plans-hold-note">Paid the whole season? Drop to $19/month for a 120-day off-season period. Keeps your account and unused reads.</p>
              </div>
            </div>
            <p className="plans-desc">1 read = one finished lab report you upload, from any lab.</p>
            <ul>
              <li>Every nutrient, by growth stage, per varietal</li>
              <li>
                <strong>Monthly:</strong> 6 reads when you sign up, plus 2 more each paid month (about 24 a season)
              </li>
              <li>
                <strong>Yearly:</strong> 36 reads up front
              </li>
              <li>Up to 40 petiole and soil reads per season</li>
            </ul>
            <p className="plans-note">Miss a month and you lose only your unused reads. Reports already read stay yours.</p>
          </article>

          <article className="plans-card plans-slim">
            <div className="plans-row">
              <h2>Free</h2>
              <p className="plans-price">$0</p>
            </div>
            <p>The full map and logs, plus 1 read to try it out. No acreage cap. The nutrient table is locked past Nitrogen.</p>
          </article>

          <article className="plans-card plans-slim">
            <div className="plans-row">
              <h2>Read pack</h2>
              <p className="plans-price">
                $79 <span>/10 reads</span>
              </p>
            </div>
            <p>Need more? Add 10 more lab report reads on any paid plan.</p>
          </article>

          <p className="eyebrow plans-larger-label">For larger vineyards</p>
          <div className="plans-folds">
            <PlanFold badge="Up to 100 acres" name="Estate" price="$149" unit="/month">
              <p className="plans-sub">or $1,490/year</p>
              <ul>
                <li>120 reads a year, or 150 when you pay $1,490 upfront</li>
                <li>No season cap on reads. Extra reads come in packs.</li>
                <li>Full nutrient plan on Apply and Plan</li>
              </ul>
            </PlanFold>
            <PlanFold badge="Yearly only" name="Grand Cru" price="$3,000" unit="/year">
              <ul>
                <li>Any acreage</li>
                <li>Unlimited reads</li>
              </ul>
            </PlanFold>
          </div>

          <section className="plans-how">
            <div>
              <h2>How sample reads work</h2>
              <p>
                A sample read is Don Vinote reading one finished petiole or soil lab report you upload, from any lab, and putting it to work in your plan.
              </p>
            </div>
            <ol>
              <li>
                <span>1</span>
                <div>
                  <h3>Try it free</h3>
                  <p>The Free plan includes 1 read to try it out.</p>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <h3>Monthly or yearly</h3>
                  <p>Monthly: 6 reads at sign-up, plus 2 more each paid month (about 24 a season). Yearly: 36 reads up front. Cap: 40 per season.</p>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <h3>Keep your unused reads</h3>
                  <p>Miss a month and you lose only your unused reads, never reports already read. The off-season hold keeps them for next season.</p>
                </div>
              </li>
            </ol>
          </section>

          <p className="plans-yours">
            <span className="plans-gold">Your data is always yours.</span> Every report and plan you’ve made stays in your account, paid or not.
          </p>
        </div>
      </section>
      <StartFreeBand />
    </main>
  );
}
