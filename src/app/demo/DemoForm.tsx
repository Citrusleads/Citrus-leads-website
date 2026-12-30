"use client";

import { FormEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import s from "./demo.module.css";

const subscribe = () => () => {};

export function DemoForm() {
  const [done, setDone] = useState(false);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [error, setError] = useState("");
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) confirmation.current?.focus();
  }, [done]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const phone = String(data.get("phone") || "").replace(/\D/g, "");
    if (phone.length !== 10 && !(phone.length === 11 && phone.startsWith("1"))) {
      setError("Enter a 10-digit phone number, such as 407-555-0148.");
      return;
    }
    setError("");
    e.currentTarget.reset();
    setDone(true);
  }

  if (done) {
    return (
      <div className={s.confirmation} ref={confirmation} tabIndex={-1} role="status">
        <span className={s.successIcon} aria-hidden="true">✓</span>
        <h2>Demo request complete</h2>
        <p>
          This is where a homeowner would see confirmation that their service request was
          received.
        </p>
        <p><strong>Nothing was sent or saved.</strong> This is only a sample landing page.</p>
        <button type="button" className={s.secondary} onClick={() => setDone(false)}>
          Try the demo again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={s.form}>
      <h2 id="request-title">Request home service</h2>
      <p className={s.formIntro}>Tell us what you need. It only takes a minute.</p>
      <label>
        Your name
        <input name="name" autoComplete="off" required maxLength={80} placeholder="Alex Morgan" />
      </label>
      <div className={s.formRow}>
        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="off"
            required
            maxLength={20}
            placeholder="407-555-0148"
            aria-describedby={error ? "demo-form-error" : undefined}
          />
        </label>
        <label>
          ZIP code
          <input name="zip" inputMode="numeric" autoComplete="off" required pattern="[0-9]{5}" maxLength={5} placeholder="32803" title="Enter a 5-digit ZIP code" />
        </label>
      </div>
      <label>
        What can we help with?
        <select name="service" required defaultValue="">
          <option value="" disabled>Choose a service</option>
          <option>AC repair</option>
          <option>AC replacement</option>
          <option>Heating repair or installation</option>
          <option>HVAC maintenance</option>
        </select>
      </label>
      {error && <p className={s.error} id="demo-form-error" role="alert">{error}</p>}
      <button className={s.primary} type="submit" disabled={!ready}>Request service</button>
      <p className={s.note}>Demo form: use sample details. No information is sent or saved.</p>
      <noscript><p className={s.note}>Enable JavaScript to try this demo form.</p></noscript>
    </form>
  );
}
