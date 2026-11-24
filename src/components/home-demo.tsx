import { useEffect, useRef } from "react";
import { OpenAppLink } from "@/components/open-app";
import { scenes, DEMO_STARTS, DEMO_CYCLE, DEMO_LOOP } from "@/content/home-demo";
import { copy } from "@/content/copy";

const steps = copy.home.demo.steps;
const shots = scenes.flatMap((scene) => scene.frames.map((frame) => ({ src: frame.src, alt: frame.alt })));
const STARTS = DEMO_STARTS;
const CYCLE = DEMO_CYCLE;

if (typeof window !== "undefined") {
  for (const shot of shots) {
    const image = new Image();
    image.decoding = "sync";
    image.src = shot.src;
    image.decode?.().catch(() => undefined);
  }
}

function decoded(image: HTMLImageElement) {
  return image.complete && image.naturalWidth > 0;
}

function frameAt(time: number) {
  const local = ((time % CYCLE) + CYCLE) % CYCLE;
  if (local >= DEMO_LOOP) return 0;
  let index = 0;
  for (let i = 0; i < STARTS.length; i++) if (local >= STARTS[i]) index = i;
  return index;
}

export function HomeDemo() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;
    const root: HTMLDivElement = rootEl;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const layers = [...root.querySelectorAll<HTMLElement>(".demo-shot")];
    const images = layers.map((layer) => layer.querySelector("img") as HTMLImageElement);
    let alive = true;
    let playing = false;
    let raf = 0;

    images.forEach((image) => {
      image.decoding = "sync";
      image.decode?.().catch(() => undefined);
    });

    function syncHold() {
      const anim = layers[0]?.getAnimations().find((item) => (item as CSSAnimation).animationName === "demo-op-0");
      const active = playing ? frameAt(Number(anim?.currentTime || 0)) : 0;
      if (decoded(images[active])) {
        layers.forEach((layer) => layer.classList.remove("is-hold", "is-gated"));
        return;
      }
      let hold = 0;
      for (let step = 1; step <= images.length; step++) {
        const index = (active - step + images.length) % images.length;
        if (decoded(images[index])) {
          hold = index;
          break;
        }
      }
      layers.forEach((layer, index) => {
        layer.classList.toggle("is-hold", index === hold && decoded(images[index]));
        layer.classList.toggle("is-gated", !decoded(images[index]));
      });
    }

    function watch() {
      if (!alive) return;
      syncHold();
      if (images.some((image) => !decoded(image))) raf = window.requestAnimationFrame(watch);
    }

    const fallback = window.setTimeout(begin, 1500);
    Promise.all(images.slice(0, 2).map((image) => image.decode().catch(() => undefined))).then(() => {
      if (alive) begin();
    });

    function begin() {
      if (playing) return;
      playing = true;
      window.clearTimeout(fallback);
      if (!reduce) root.classList.add("is-playing");
      watch();
    }

    return () => {
      alive = false;
      window.clearTimeout(fallback);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="demo-module home-demo">
      <div className="demo-layout">
        <div className="demo-copy">
          <ol className="demo-steps" aria-label={copy.home.demo.stepsLabel}>
            {steps.map((item, index) => (
              <li key={item.id} className="demo-step">
                <button type="button" aria-label={`${index + 1} ${item.title}`}>
                  <span className="demo-num" aria-hidden="true">{index + 1}</span>
                  <span className="demo-step-copy">
                    <span className="demo-label">{item.title}</span>
                    <span className="demo-progress" aria-hidden="true">
                      <span />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="demo-explain">
            {steps.map((item) => (
              <div key={item.id} className="demo-explain-pane">
                <p className="demo-line">{item.line}</p>
              </div>
            ))}
          </div>
          <div className="demo-cta">
            <OpenAppLink className="btn btn-primary" />
          </div>
        </div>
        <div className="demo-phone">
          <div className="demo-glow" aria-hidden="true" />
          <div className="demo-bezel">
            <div className="demo-screen">
              {shots.map((item, index) => (
                <div key={item.src} className="demo-layer demo-shot">
                  <img
                    className="demo-frame"
                    src={item.src}
                    alt={index === 0 ? item.alt : ""}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                  />
                </div>
              ))}
              <span className="demo-touch" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}