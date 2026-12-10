"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/icons";

type FormState = "idle" | "submitting" | "success" | "error";

const countries = [
  ["CO", "Colombia", "+57"],
  ["US", "United States", "+1"],
  ["CA", "Canada", "+1"],
  ["MX", "Mexico", "+52"],
  ["AR", "Argentina", "+54"],
  ["BR", "Brazil", "+55"],
  ["CL", "Chile", "+56"],
  ["PE", "Peru", "+51"],
  ["EC", "Ecuador", "+593"],
  ["PA", "Panama", "+507"],
  ["CR", "Costa Rica", "+506"],
  ["ES", "Spain", "+34"],
  ["GB", "United Kingdom", "+44"],
  ["DE", "Germany", "+49"],
  ["FR", "France", "+33"],
  ["IT", "Italy", "+39"],
  ["AU", "Australia", "+61"],
  ["IN", "India", "+91"],
] as const;
const types = [
  ["WEBSITE", "Website or landing page"],
  ["ECOMMERCE", "E-commerce or catalog"],
  ["SOFTWARE", "Software or application"],
  ["AUTOMATION_AI", "Automation or AI"],
  ["DESIGN", "Digital product design"],
  ["CONSULTING", "Consulting or support"],
  ["OTHER", "Other / I'd like to explore"],
];
const budgets = [
  ["UNDER_2K", "Under 2,000"],
  ["2K_5K", "2,000 – 5,000"],
  ["5K_10K", "5,000 – 10,000"],
  ["10K_25K", "10,000 – 25,000"],
  ["OVER_25K", "Over 25,000"],
  ["UNSURE", "Not sure yet"],
];

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const submissionInFlight = useRef(false);
  const [country, setCountry] = useState("CO");
  const selectedCountry =
    countries.find(([code]) => code === country) ?? countries[0];
  const submissionsEnabled =
    process.env.NEXT_PUBLIC_CONTACT_SUBMISSIONS_ENABLED === "true";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInFlight.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    submissionInFlight.current = true;
    const values = new FormData(form);
    setState("submitting");
    setMessage("");
    const payload = {
      name: String(values.get("name") ?? ""),
      email: String(values.get("email") ?? ""),
      phone: `${selectedCountry[2]}${String(values.get("phone") ?? "").replace(/[^0-9]/gu, "")}`,
      company: String(values.get("company") ?? "") || undefined,
      projectType: String(values.get("projectType") ?? ""),
      budget: String(values.get("budget") ?? "") || undefined,
      description: String(values.get("description") ?? ""),
      privacyAccepted: values.get("privacyAccepted") === "on",
      website: String(values.get("website") ?? ""),
    };
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? ""}/api/enquiries`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setState("error");
        setMessage(
          response.status === 429
            ? "We've received several requests from this connection. Wait a minute and try again."
            : "We couldn't submit your enquiry. Check your details and try again.",
        );
        return;
      }
      setState("success");
      setMessage(
        "Thank you! Your enquiry was received and recorded.",
      );
      form.reset();
      void data;
    } catch {
      setState("error");
      setMessage(
        "We couldn't connect to the service. Your enquiry wasn't saved; please try again in a few minutes.",
      );
    } finally {
      submissionInFlight.current = false;
    }
  }

  if (!submissionsEnabled) {
    return (
      <div className="contact-form-disabled" role="status">
        <h2>Enquiry form temporarily unavailable</h2>
        <p>We are completing our privacy and data-handling review. Please contact us through the channels listed on this page.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate={false}>
      <div className="form-field">
        <label htmlFor="name">
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          minLength={2}
          maxLength={100}
          placeholder="What's your name?"
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="email">
          Email address <span aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder="name@company.com"
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="country">
          Country <span aria-hidden="true">*</span>
        </label>
        <select
          id="country"
          name="country"
          value={country}
          onChange={(event) => setCountry(event.target.value)}
          required
        >
          {countries.map(([code, label, dialCode]) => (
            <option key={code} value={code}>
              {label} ({dialCode})
            </option>
          ))}
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="phone">
          Phone or WhatsApp <span aria-hidden="true">*</span>
        </label>
        <div className="phone-input-group">
          <span
            className="phone-dial-code"
            aria-label={`Dialing code ${selectedCountry[2]}`}
          >
            {selectedCountry[2]}
          </span>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel-national"
            inputMode="numeric"
            pattern="[0-9 \(\)\-]{6,20}"
            maxLength={20}
            placeholder="300 123 4567"
            aria-describedby="phone-hint"
            required
          />
        </div>
        <span className="field-hint" id="phone-hint">
          Select your country; the dialing code will be added automatically.
        </span>
      </div>
      <div className="form-field">
        <label htmlFor="company">
          Company <span className="field-hint">(optional)</span>
        </label>
        <input
          id="company"
          name="company"
          autoComplete="organization"
          maxLength={120}
          placeholder="Your company name"
        />
      </div>
      <div className="form-field">
        <label htmlFor="projectType">
          What do you have in mind? <span aria-hidden="true">*</span>
        </label>
        <select id="projectType" name="projectType" defaultValue="" required>
          <option value="" disabled>
            Select an option
          </option>
          {types.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="form-field full">
        <label htmlFor="budget">
          Estimated budget <span className="field-hint">(optional)</span>
        </label>
        <select id="budget" name="budget" defaultValue="">
          <option value="">I'd prefer to discuss this</option>
          {budgets.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <span className="field-hint">
          Indicative ranges in USD. Sharing this helps us suggest a
          realistic scope.
        </span>
      </div>
      <div className="form-field full">
        <label htmlFor="description">
          Tell us about your project <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          minLength={20}
          maxLength={4000}
          placeholder="What would you like to solve? Is there a deadline or context we should know about?"
          required
        />
        <span className="field-hint">Between 20 and 4,000 characters.</span>
      </div>
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this field blank</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="privacy-check">
        <input type="checkbox" name="privacyAccepted" required />
        <span>
          I have read and agree to the{" "}
          <Link href="/privacidad">privacy notice</Link>.{" "}
          <span aria-hidden="true">*</span>
        </span>
      </label>
      {message && (
        <div
          className={`form-status ${state}`}
          role={state === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {message}
        </div>
      )}
      <button
        className="button button-dark form-submit"
        type="submit"
        disabled={state === "submitting"}
      >
        {state === "submitting" ? "Sending…" : "Submit enquiry"}
        <Arrow />
      </button>
    </form>
  );
}
