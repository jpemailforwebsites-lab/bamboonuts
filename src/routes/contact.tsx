import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/contact-form";
import { StartFreeBand } from "@/components/start-free-band";
import { copy } from "@/content/copy";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: copy.pages.contact.title },
      { name: "description", content: copy.contact.lede },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [walkthrough, setWalkthrough] = useState(false);

  return (
    <main id="content">
      <section className="section">
        <div className="wrap">
          <header className="contact-intro">
            <h1>{copy.contact.title}</h1>
            <p className="lede">{copy.contact.lede}</p>
          </header>
          <div className="contact-board">
            <ContactForm walkthrough={walkthrough} onWalkthrough={setWalkthrough} />
            <aside className="walk-card">
              <h2>{copy.contact.bookTitle}</h2>
              <p>{copy.contact.bookBody}</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setWalkthrough(true);
                  document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }}
              >
                {copy.contact.bookButton}
              </button>
            </aside>
          </div>
        </div>
      </section>
      <StartFreeBand />
    </main>
  );
}
