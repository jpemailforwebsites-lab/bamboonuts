import { createFileRoute } from "@tanstack/react-router";
import { HomeDemo } from "@/components/home-demo";
import { StartFreeBand } from "@/components/start-free-band";
import { scenes } from "@/content/home-demo";
import { copy } from "@/content/copy";

const demoFrames = scenes.flatMap((scene) => scene.frames.map((frame) => frame.src));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: copy.pages.home.title },
      { name: "description", content: copy.pages.home.description },
    ],
    links: demoFrames.map((href) => ({ rel: "preload", as: "image", href })),
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main id="content">
      <section className="home-demo-section">
        <div className="wrap">
          <header className="home-intro home-hero">
            <h1 className="display">
              {copy.home.headline.split(", ").map((part, index, all) => (
                <span key={part}>
                  {part}
                  {index < all.length - 1 ? (
                    <>
                      ,<br />
                    </>
                  ) : null}
                </span>
              ))}
            </h1>
            <p className="lede">{copy.home.lede}</p>
          </header>
          <HomeDemo />
        </div>
      </section>
      <StartFreeBand />
    </main>
  );
}
