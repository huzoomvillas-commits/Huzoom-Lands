"use client";

import { useId, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { BUDGET_OPTIONS_AR, PLOT_SIZE_OPTIONS_AR } from "@/lib/ar";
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
const optionStyle = { color: "#1A1A1A", backgroundColor: "#FFFFFF" };

export function LeadFormAr({
  location,
  heading = "اطلب قائمة القطع المتاحة والأسعار",
  valueTrigger = "احصل على أحجام قطع Huzoom Lusail والأسعار وتفاصيل التملّك الحر.",
  ctaLabel = "اطلب قائمة القطع المتاحة والأسعار",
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
    if (!form.fullName.trim()) next.fullName = "يرجى إدخال الاسم الكامل.";
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 7) next.phone = "يرجى إدخال رقم هاتف / واتساب صحيح.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "يرجى إدخال بريد إلكتروني صحيح.";
    if (!form.plotSize) next.plotSize = "يرجى اختيار المساحة المفضّلة.";
    if (!form.budget) next.budget = "يرجى اختيار الميزانية الاستثمارية.";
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
        page: pathname ?? "/ar/",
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
        <p className="text-lg font-semibold text-gold">شكراً لك — تم استلام طلبك.</p>
        <p className="mt-2 text-sm text-charcoal/70">
          سيتواصل معك أحد مستشاري العقارات قريباً مع قائمة القطع المتاحة
          والأسعار في Huzoom Lusail.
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
          الاسم الكامل
        </label>
        <input
          id={`${uid}-fullName`}
          type="text"
          autoComplete="name"
          value={form.fullName}
          onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
          className={inputClass}
          placeholder="اسمك الكامل"
        />
        {errors.fullName && <p className={errorClass}>{errors.fullName}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-phone`} className={labelClass}>
          رقم الهاتف / واتساب
        </label>
        <div dir="ltr" className="flex">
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
            className={`${inputClass} rounded-l-none border-l-0 text-left`}
            placeholder="5555 5555"
          />
        </div>
        {errors.phone && <p className={errorClass}>{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-email`} className={labelClass}>
          البريد الإلكتروني
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          dir="ltr"
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          className={`${inputClass} text-left`}
          placeholder="you@example.com"
        />
        {errors.email && <p className={errorClass}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-plotSize`} className={labelClass}>
          المساحة المفضّلة
        </label>
        <select
          id={`${uid}-plotSize`}
          value={form.plotSize}
          onChange={(e) => setForm((f) => ({ ...f, plotSize: e.target.value }))}
          className={inputClass}
        >
          <option value="" style={optionStyle}>
            اختر المساحة المفضّلة
          </option>
          {PLOT_SIZE_OPTIONS_AR.map((opt) => (
            <option key={opt.value} value={opt.value} style={optionStyle}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.plotSize && <p className={errorClass}>{errors.plotSize}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-budget`} className={labelClass}>
          الميزانية الاستثمارية
        </label>
        <select
          id={`${uid}-budget`}
          value={form.budget}
          onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
          className={inputClass}
        >
          <option value="" style={optionStyle}>
            اختر الميزانية الاستثمارية
          </option>
          {BUDGET_OPTIONS_AR.map((opt) => (
            <option key={opt.value} value={opt.value} style={optionStyle}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.budget && <p className={errorClass}>{errors.budget}</p>}
      </div>

      <div>
        <label htmlFor={`${uid}-notes`} className={labelClass}>
          ملاحظات إضافية / متطلبات خاصة
        </label>
        <textarea
          id={`${uid}-notes`}
          rows={3}
          value={form.notes}
          onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          className={inputClass}
          placeholder="أخبرنا عن متطلباتك (اختياري)"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-lg bg-gold px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-charcoal transition-all duration-200 hover:scale-[1.015] hover:opacity-90 active:scale-[0.98] disabled:opacity-60 disabled:hover:scale-100"
      >
        {status === "submitting" ? "جارٍ الإرسال…" : ctaLabel}
      </button>

      {status === "error" && (
        <p className="text-xs text-red-500">
          حدث خطأ ما. يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة عبر واتساب.
        </p>
      )}

      <p className="text-[11px] leading-snug text-charcoal/50">
        بإرسال هذا النموذج، فإنك توافق على أن يتواصل معك مستشار مستقل بخصوص
        خيارات الأراضي في Huzoom Lusail. هزوم لاندز بوابة استشارية مستقلة،
        وليست منصة رسمية لمطور أو جهة حكومية.
      </p>
    </form>
  );
}
