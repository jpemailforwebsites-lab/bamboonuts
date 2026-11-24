import { useRef, useState, type KeyboardEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { StartFreeBand } from "@/components/start-free-band";
import { copy } from "@/content/copy";
import { featureVideoPoster, featureVideoReady, featureVideos } from "@/content/feature-videos";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: copy.pages.features.title },
      { name: "description", content: copy.pages.features.description },
    ],
  }),
  component: FeaturesPage,
});

function FeaturesPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const clip = featureVideos[index];
  const ready = featureVideoReady.has(clip.src);

  function select(next: number) {
    videoRef.current?.pause();
    setIndex(next);
  }

  function onTabsKey(event: KeyboardEvent<HTMLDivElement>) {
    const last = featureVideos.length - 1;
    let next = index;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    select(next);
  }

  return (
    <main id="content">
      <section className="section features-page">
        <div className="wrap">
          <header className="feat-intro">
            <h1>{copy.features.title}</h1>
            <p className="lede">{copy.features.lede}</p>
          </header>

          <div className="feat-tabs" role="tablist" aria-label="Features" onKeyDown={onTabsKey}>
            {featureVideos.map((item, itemIndex) => {
              const selected = itemIndex === index;
              return (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  id={`feat-tab-${item.tab}`}
                  aria-selected={selected}
                  aria-controls="feat-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(itemIndex)}
                >
                  {item.tab}
                </button>
              );
            })}
          </div>

          <div className="feat-stage" role="tabpanel" id="feat-panel" aria-labelledby={`feat-tab-${clip.tab}`}>
            <div className="feat-phone">
              {ready ? (
                <video
                  key={clip.src}
                  ref={videoRef}
                  controls
                  playsInline
                  preload="metadata"
                  poster={featureVideoPoster[clip.src]}
                  aria-label={`${clip.tab}. ${clip.sentence}`}
                >
                  <source src={clip.src} type="video/mp4" />
                </video>
              ) : (
                <div className="feat-soon">Video coming</div>
              )}
            </div>
            <p className="feat-line">{clip.sentence}</p>
          </div>
        </div>
      </section>
      <StartFreeBand />
    </main>
  );
}
