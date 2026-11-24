import { useEffect, useState } from "react";
import { copy } from "@/content/copy";

export function ContactForm({
  walkthrough,
  onWalkthrough,
}: {
  walkthrough: boolean;
  onWalkthrough: (value: boolean) => void;
}) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!walkthrough) return;
    document.getElementById("when")?.focus();
  }, [walkthrough]);

  if (sent) {
    return (
      <div className="form" id="contact-form">
        <p className="thanks" role="status">
          {copy.contact.thanks}
        </p>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      className="form"
      noValidate={false}
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        // TODO: send `data` to the real contact endpoint. There is no backend yet.
        void data;
        setSent(true);
      }}
    >
      <div className="field">
        <label htmlFor="name">{copy.contact.name}</label>
        <input id="name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="email">{copy.contact.email}</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="acres">{copy.contact.acres}</label>
        <input id="acres" name="acres" type="number" inputMode="decimal" min="0" step="any" required />
      </div>
      <div className="field">
        <label htmlFor="question">{copy.contact.question}</label>
        <textarea id="question" name="question" className="question" required />
      </div>
      <label className="walk-toggle">
        <input
          type="checkbox"
          name="walkthrough"
          checked={walkthrough}
          onChange={(event) => onWalkthrough(event.target.checked)}
        />
        {copy.contact.walkthrough}
      </label>
      {walkthrough ? (
        <div className="field">
          <label htmlFor="when">{copy.contact.when}</label>
          <input id="when" name="when" type="text" autoComplete="off" required />
        </div>
      ) : null}
      <button className="btn btn-primary" type="submit">
        {copy.contact.send}
      </button>
    </form>
  );
}
