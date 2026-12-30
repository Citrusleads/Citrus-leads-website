"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  SERVICE_AREAS,
  buildInquiryMailto,
  validateInquiry,
  type FieldErrors,
  type InquiryRecord,
} from "@/lib/inquiry";

const initial = {
  name: "",
  companyName: "",
  phone: "",
  email: "",
  serviceArea: "",
  monthlyLeadGoal: "",
  website: "",
};

export function InquiryForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState<InquiryRecord | null>(null);
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!submitted) return;
    const node = confirmation.current;
    if (!node) return;
    node.scrollIntoView({ block: "start" });
    node.focus({ preventScroll: true });
  }, [submitted]);

  function update(field: keyof typeof initial, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field as keyof FieldErrors]) return current;
      const next = { ...current };
      delete next[field as keyof FieldErrors];
      return next;
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateInquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(result.data);
    setValues(initial);
  }

  if (submitted) {
    return (
      <div className="confirm-card" ref={confirmation} tabIndex={-1} role="status">
        <p className="eyebrow">Ready to send</p>
        <h3>Thanks, {submitted.name.split(" ")[0]}.</h3>
        <p>
          Your shop details are ready. Email Kenneth with the prefilled request, or call him now to
          review your Central Florida service area and a month-to-month plan.
        </p>
        <div className="confirm-actions">
          <a className="btn btn-primary btn-block" href={buildInquiryMailto(submitted)}>
            Email Kenneth your details
          </a>
          <a className="btn btn-call btn-block" href="tel:+13217490116">
            Call (321) 749-0116
          </a>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setSubmitted(null)}
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <span className="field-error">{errors.name}</span> : null}
        </label>
        <label>
          Company name
          <input
            name="companyName"
            autoComplete="organization"
            value={values.companyName}
            onChange={(event) => update("companyName", event.target.value)}
            aria-invalid={Boolean(errors.companyName)}
          />
          {errors.companyName ? <span className="field-error">{errors.companyName}</span> : null}
        </label>
        <label>
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="field-error">{errors.email}</span> : null}
        </label>
        <label>
          Service area
          <select
            name="serviceArea"
            value={values.serviceArea}
            onChange={(event) => update("serviceArea", event.target.value)}
            aria-invalid={Boolean(errors.serviceArea)}
          >
            <option value="">Select a county</option>
            {SERVICE_AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
          {errors.serviceArea ? <span className="field-error">{errors.serviceArea}</span> : null}
        </label>
        <label>
          Monthly lead goal
          <input
            name="monthlyLeadGoal"
            type="number"
            min={1}
            max={200}
            inputMode="numeric"
            value={values.monthlyLeadGoal}
            onChange={(event) => update("monthlyLeadGoal", event.target.value)}
            aria-invalid={Boolean(errors.monthlyLeadGoal)}
          />
          {errors.monthlyLeadGoal ? <span className="field-error">{errors.monthlyLeadGoal}</span> : null}
        </label>
      </div>
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </label>
      </div>
      <button type="submit" className="btn btn-primary btn-block">
        Request a Free Market Check
      </button>
      <p className="form-note">
        We use this to follow up about Citrus Leads for your shop. We do not sell your information.
      </p>
    </form>
  );
}
