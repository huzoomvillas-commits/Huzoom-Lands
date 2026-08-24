"use client";

import { useId, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { BUDGET_OPTIONS, PLOT_SIZE_OPTIONS } from "@/lib/constants";
import { trackLeadFormSubmission } from "@/lib/analytics";

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  plotSize: string;
  budget: string;
  notes: string;
};

const initialState: FormState = {
  fullName: "",
  phone: "",
  email: "",
  plotSize: "",
  budget: "",
  notes: "",
};

type Status = "idle" | "submitting" | "success" | "error";

const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-charcoal/80";
const inputClass =
  "w-full rounded-lg border border-charcoal/15 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 outline-none transition-shadow focus:ring-2 focus:ring-gold/60";
const errorClass = "mt-1 text-xs text-red-500";
// Native <select> dropdown popups are rendered by the OS/browser with a
// light background regardless of page theme, so <option> text must stay
// dark to remain readable.
const optionStyle = { color: "#1A1A1A", backgroundColor: "#FFFFFF" };

export function LeadForm({
  location,
  heading = "Request Available Plot Sheet & Pricing",
  valueTrigger = "Get available Huzoom Lusail plot sizes, pricing and freehold details.",
  ctaLabel = "Request Available Plot Sheet & Pricing",
}: {
  location: string;
  heading?: string;
  valueTrigger?: string;
  ctaLabel?: string;
}) {
  const uid = useId();
  const pathname = usePathname();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 7) next.phone = "Please enter a valid phone / WhatsApp number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email address.";
    if (!form.plotSize) next.plotSize = "Please select a preferred land size.";
    if (!form.budget) next.budget = "Please select an investment budget.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, page: pathname, formLocation: location }),
      });
      if (!res.ok) throw new Error("Submission failed");

      trackLeadFormSubmission({
        formLocation: location,
        plotSize: form.plotSize,
        budget: form.budget,
        page: pathname ?? "/",
      });

      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-gold/30 bg-white p-6 text-center shadow-sm">
        <p className="text-lg font-semibold text-gold">Thank you — request received.</p>
        <p className="mt-2 text-sm text-charcoal/70">
          A property advisor will contact you shortly with the available plot
          sheet and pricing for Huzoom Lusail.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label={heading}
      className="space-y-4 rounded-2xl border border-gold/30 bg-white p-5 shadow-xl shadow-charcoal/10 sm:p-6"
    >
      <div>
        <p className="text-base font-bold text-charcoal">{heading}</p>
        <p className="mt-1 text-xs text-charcoal/60">{valueTrigger}</p>
      </div>

      <div>
        <label htmlFor={`${uid}-fullName`} className={labelClass}>
          Full Name
        </label>
        <input
          id={`${uid}-fullName`}
          type="text"
          autoComplete="name"
          value={form.fullName}
          onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
          className={inputClass}
          placeholder="Your full name"
        />
        {errors.fullName && <p className={errorClass}>{errors.fullName}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-phone`} className={labelClass}>
          Phone / WhatsApp Number
        </label>
        <div className="flex">
          <span className="flex items-center rounded-l-lg border border-r-0 border-charcoal/15 bg-cream px-3 text-sm font-medium text-charcoal/70">
            +974
          </span>
          <input
            id={`${uid}-phone`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            className={`${inputClass} rounded-l-none border-l-0`}
            placeholder="5555 5555"
          />
        </div>
        {errors.phone && <p className={errorClass}>{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-email`} className={labelClass}>
          Email Address
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          className={inputClass}
          placeholder="you@example.com"
        />
        {errors.email && <p className={errorClass}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-plotSize`} className={labelClass}>
          Preferred Land Size
        </label>
        <select
          id={`${uid}-plotSize`}
          value={form.plotSize}
          onChange={(e) => setForm((f) => ({ ...f, plotSize: e.target.value }))}
          className={inputClass}
        >
          <option value="" style={optionStyle}>
            Select preferred land size
          </option>
          {PLOT_SIZE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} style={optionStyle}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.plotSize && <p className={errorClass}>{errors.plotSize}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-budget`} className={labelClass}>
          Investment Budget
        </label>
        <select
          id={`${uid}-budget`}
          value={form.budget}
          onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
          className={inputClass}
        >
          <option value="" style={optionStyle}>
            Select investment budget
          </option>
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} style={optionStyle}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.budget && <p className={errorClass}>{errors.budget}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-notes`} className={labelClass}>
          Additional Notes / Specific Requirements
        </label>
        <textarea
          id={`${uid}-notes`}
          rows={3}
          value={form.notes}
          onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          className={inputClass}
          placeholder="Tell us about your requirements (optional)"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-lg bg-gold px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-charcoal transition-all duration-200 hover:scale-[1.015] hover:opacity-90 active:scale-[0.98] disabled:opacity-60 disabled:hover:scale-100"
      >
        {status === "submitting" ? "Submitting…" : ctaLabel}
      </button>

      {status === "error" && (
        <p className="text-xs text-red-500">
          Something went wrong. Please try again or WhatsApp us directly.
        </p>
      )}

      <p className="text-[11px] leading-snug text-charcoal/50">
        By submitting, you agree to be contacted by an independent advisor
        regarding Huzoom Lusail land options. Huzoom Lands is an independent
        advisory portal, not an official developer or government platform.
      </p>
    </form>
  );
}
