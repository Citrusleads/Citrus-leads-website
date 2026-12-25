"use client";

import { FormEvent, useState } from "react";
import { SERVICE_AREAS, validateInquiry, type FieldErrors } from "@/lib/inquiry";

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
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  function update(field: keyof typeof initial, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field as keyof FieldErrors]) return current;
      const next = { ...current };
      delete next[field as keyof FieldErrors];
      return next;
    });
    if (formError) setFormError("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const result = validateInquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        name?: string;
        error?: string;
        errors?: FieldErrors;
      };
      if (!response.ok) {
        setErrors(data.errors ?? {});
        setFormError(data.error ?? "We could not send your request. Please try again.");
        return;
      }
      setSubmittedName(data.name || values.name.trim());
      setValues(initial);
    } catch {
      setFormError("We could not send your request. Call (321) 749-0116 or email kenny@citrusleads.com.");
    } finally {
      setPending(false);
    }
  }

  if (submittedName) {
    return (
      <div className="confirm-card" role="status">
        <p className="eyebrow">Request received</p>
        <h3>Thanks, {submittedName.split(" ")[0]}.</h3>
        <p>
          Kenny will follow up to review your Central Florida service area and talk through a
          month-to-month plan. If you want to talk sooner, call{" "}
          <a href="tel:+13217490116">(321) 749-0116</a>.
        </p>
        <button type="button" className="btn btn-secondary" onClick={() => setSubmittedName("")}>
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
      {formError ? <p className="form-error">{formError}</p> : null}
      <button type="submit" className="btn btn-primary btn-block" disabled={pending}>
        {pending ? "Sending request…" : "Request a Free Market Check"}
      </button>
      <p className="form-note">
        We use this to follow up about Citrus Leads for your shop. We do not sell your information.
      </p>
    </form>
  );
}
