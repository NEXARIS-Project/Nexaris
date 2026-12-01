"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/icons";

type FormState = "idle" | "submitting" | "success" | "error";
const types = [
  ["WEBSITE", "Sitio web o landing page"],
  ["ECOMMERCE", "E-commerce o catálogo"],
  ["SOFTWARE", "Software o aplicación"],
  ["AUTOMATION_AI", "Automatización o IA"],
  ["DESIGN", "Diseño de producto digital"],
  ["CONSULTING", "Consultoría o soporte"],
  ["OTHER", "Otro / quiero explorarlo"],
];
const budgets = [
  ["UNDER_2K", "Menos de 2.000"],
  ["2K_5K", "2.000 – 5.000"],
  ["5K_10K", "5.000 – 10.000"],
  ["10K_25K", "10.000 – 25.000"],
  ["OVER_25K", "Más de 25.000"],
  ["UNSURE", "Aún no lo sé"],
];

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    setState("submitting");
    setMessage("");
    const payload = {
      name: String(values.get("name") ?? ""),
      email: String(values.get("email") ?? ""),
      company: String(values.get("company") ?? "") || undefined,
      projectType: String(values.get("projectType") ?? ""),
      budget: String(values.get("budget") ?? "") || undefined,
      description: String(values.get("description") ?? ""),
      privacyAccepted: values.get("privacyAccepted") === "on",
      website: String(values.get("website") ?? ""),
    };
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/api/enquiries`,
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
            ? "Hemos recibido varias solicitudes desde esta conexión. Espera un minuto e inténtalo de nuevo."
            : "No pudimos enviar tu solicitud. Revisa los datos e inténtalo de nuevo.",
        );
        return;
      }
      setState("success");
      setMessage(
        "Tu solicitud quedó guardada en la base de datos conectada a este entorno. No se envió ningún correo ni notificación automática.",
      );
      form.reset();
      void data;
    } catch {
      setState("error");
      setMessage(
        "No pudimos conectar con el servicio. Tu solicitud no se guardó; inténtalo de nuevo en unos minutos.",
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate={false}>
      <div className="form-field">
        <label htmlFor="name">
          Nombre <span aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          minLength={2}
          maxLength={100}
          placeholder="¿Cómo te llamas?"
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="email">
          Correo electrónico <span aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder="nombre@empresa.com"
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="company">
          Empresa <span className="field-hint">(opcional)</span>
        </label>
        <input
          id="company"
          name="company"
          autoComplete="organization"
          maxLength={120}
          placeholder="Nombre de tu empresa"
        />
      </div>
      <div className="form-field">
        <label htmlFor="projectType">
          ¿Qué tienes en mente? <span aria-hidden="true">*</span>
        </label>
        <select id="projectType" name="projectType" defaultValue="" required>
          <option value="" disabled>
            Selecciona una opción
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
          Presupuesto estimado <span className="field-hint">(opcional)</span>
        </label>
        <select id="budget" name="budget" defaultValue="">
          <option value="">Prefiero conversarlo</option>
          {budgets.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <span className="field-hint">
          Rangos orientativos en USD. Compartirlo nos ayuda a proponer un
          alcance realista.
        </span>
      </div>
      <div className="form-field full">
        <label htmlFor="description">
          Cuéntanos sobre tu proyecto <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          minLength={20}
          maxLength={4000}
          placeholder="¿Qué te gustaría resolver? ¿Hay una fecha o contexto que debamos conocer?"
          required
        />
        <span className="field-hint">Entre 20 y 4.000 caracteres.</span>
      </div>
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="website">Deja este campo vacío</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="privacy-check">
        <input type="checkbox" name="privacyAccepted" required />
        <span>
          He leído y acepto el{" "}
          <Link href="/privacidad">aviso de privacidad</Link>.{" "}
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
        {state === "submitting" ? "Enviando…" : "Enviar solicitud"}
        <Arrow />
      </button>
    </form>
  );
}
