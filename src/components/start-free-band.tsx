import { OpenAppLink } from "@/components/open-app";
import { copy } from "@/content/copy";

/** Shared closing call to action, placed at the end of each live page. */
export function StartFreeBand() {
  return (
    <section className="band">
      <div className="band-bg" aria-hidden="true">
        <img src="/mood/vineyard-texture.jpg" alt="" />
      </div>
      <div className="wrap">
        <h2>{copy.home.closeTitle}</h2>
        <p className="lede">{copy.home.closeBody}</p>
        <div className="btn-row">
          <OpenAppLink className="btn btn-primary" />
        </div>
      </div>
    </section>
  );
}
