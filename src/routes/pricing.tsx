import { createFileRoute } from "@tanstack/react-router";
import { StartFreeBand } from "@/components/start-free-band";
import { copy } from "@/content/copy";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: copy.pages.pricing.title },
      {
        name: "description",
        content: "Don Vinote plans in CLP, IVA included. Productor, Fundo, and Empresa.",
      },
    ],
  }),
  component: PricingPage,
});

const OFFERS = [
  { label: "Preseason monthly", note: "Price locked" },
  { label: "Monthly", note: "Join anytime" },
  { label: "Full season", note: "Pay once, best value" },
] as const;

function Price({ amount }: { amount: string }) {
  return (
    <p className="plans-price">
      ${amount} <span>CLP</span>
    </p>
  );
}

function Offer({
  label,
  note,
  amount,
}: {
  label: string;
  note: string;
  amount: string;
}) {
  return (
    <div className="plans-row plans-row-stack plans-offer">
      <div>
        <p className="plans-sub">{label}</p>
        <p className="plans-muted">{note}</p>
      </div>
      <Price amount={amount} />
    </div>
  );
}

function Tier({
  name,
  blocks,
  area,
  amounts,
}: {
  name: string;
  blocks: string;
  area: string;
  amounts: readonly string[];
}) {
  return (
    <article className="plans-card">
      <div className="plans-badges">
        <span className="plans-pill">{blocks}</span>
        <span className="plans-pill plans-pill-line">{area}</span>
      </div>
      <h2>{name}</h2>
      {amounts.map((amount, index) => (
        <Offer key={OFFERS[index].label} label={OFFERS[index].label} note={OFFERS[index].note} amount={amount} />
      ))}
    </article>
  );
}

function PricingPage() {
  return (
    <main id="content">
      <section className="section plans">
        <div className="wrap">
          <header className="plans-hero">
            <p className="eyebrow">Don Vinote</p>
            <h1>
              Pricing, <span className="plans-gold">in CLP.</span>
            </h1>
            <p className="plans-lead">IVA included.</p>
          </header>

          <Tier name="Productor" blocks="Up to 5 blocks" area="8 ha" amounts={["29.990", "44.990", "299.990"]} />
          <Tier name="Fundo" blocks="Up to 20 blocks" area="40 ha" amounts={["69.990", "99.990", "699.990"]} />

          <article className="plans-card">
            <div className="plans-badges">
              <span className="plans-pill">Unlimited blocks</span>
              <span className="plans-pill plans-pill-line">160 ha</span>
              <span className="plans-pill plans-pill-line">Full season only</span>
            </div>
            <h2>Empresa</h2>
            <Offer label="Full season" note="Pay once, best value" amount="1.499.990" />
          </article>

          <article className="plans-card plans-slim">
            <div className="plans-badges">
              <span className="plans-pill">1 block</span>
            </div>
            <div className="plans-row">
              <h2>Free</h2>
              <p className="plans-price">$0</p>
            </div>
            <p>1 block, up to 1,2 ha.</p>
          </article>

          <article className="plans-card plans-slim">
            <div className="plans-row">
              <h2>Extra block</h2>
              <Price amount="34.990" />
            </div>
            <p>One extra block.</p>
          </article>
        </div>
      </section>
      <StartFreeBand />
    </main>
  );
}
