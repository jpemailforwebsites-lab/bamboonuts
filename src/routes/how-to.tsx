import { createFileRoute, redirect } from "@tanstack/react-router";
import { VideoSlot } from "@/components/video-slot";
import { SHOW_HOW_TO, VIDEO_POSTER, VIDEO_URL, copy } from "@/content/copy";

export const Route = createFileRoute("/how-to")({
  // Disabled while SHOW_HOW_TO is false. The page component below is kept so it can be turned back on.
  beforeLoad: () => {
    if (!SHOW_HOW_TO) {
      throw redirect({ to: "/" });
    }
  },
  head: () => ({
    meta: [
      { title: copy.pages.howTo.title },
      { name: "description", content: copy.pages.howTo.description },
    ],
  }),
  component: HowToPage,
});

function HowToPage() {
  return (
    <main id="content">
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{copy.howTo.eyebrow}</p>
            <h1>{copy.howTo.title}</h1>
            <p className="lede">{copy.pages.howTo.description}</p>
          </div>
          <div className="season-walk">
            <article className="video-tile">
              <VideoSlot url={VIDEO_URL} poster={VIDEO_POSTER} title={copy.howTo.seasonTitle} />
              <div className="body">
                <h2>{copy.howTo.seasonTitle}</h2>
              </div>
            </article>
          </div>
          <div className="video-grid">
            {copy.howTo.videos.map((item) => (
              <article key={item.id} className="video-tile">
                <VideoSlot url={item.src} poster={item.poster} title={item.title} />
                <div className="body">
                  <h2>{item.title}</h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
