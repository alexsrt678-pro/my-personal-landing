"use client";

import { landingContent } from "@/data/content";
import { trackEvent } from "@/lib/analytics";
import { submitLead, type LeadPayload } from "@/lib/submitLead";
import { FormEvent, useMemo, useState } from "react";

type FormState = {
  name: string;
  phoneOrTelegram: string;
  businessSector: string;
  revenueRange: string;
  mainProblem: string;
  goal: string;
  comment: string;
};

const initialState: FormState = {
  name: "",
  phoneOrTelegram: "",
  businessSector: "",
  revenueRange: "",
  mainProblem: "",
  goal: "",
  comment: ""
};

function getUtm() {
  if (typeof window === "undefined") {
    return {};
  }

  const params = new URLSearchParams(window.location.search);
  return {
    source: params.get("utm_source") || undefined,
    medium: params.get("utm_medium") || undefined,
    campaign: params.get("utm_campaign") || undefined,
    content: params.get("utm_content") || undefined,
    term: params.get("utm_term") || undefined
  };
}

export function LeadForm() {
  const content = landingContent.leadForm;
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValid = useMemo(
    () =>
      form.name.trim().length > 1 &&
      form.phoneOrTelegram.trim().length > 2 &&
      form.businessSector.trim().length > 1,
    [form.businessSector, form.name, form.phoneOrTelegram]
  );

  function updateField(field: keyof FormState, value: string) {
    setStatus("idle");
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid) {
      setStatus("error");
      return;
    }

    setIsSubmitting(true);
    trackEvent("lead_form_submit");

    const payload: LeadPayload = {
      source: "business_breakfast_landing",
      name: form.name.trim(),
      phoneOrTelegram: form.phoneOrTelegram.trim(),
      businessSector: form.businessSector.trim(),
      revenueRange: form.revenueRange.trim() || undefined,
      mainProblem: form.mainProblem.trim() || undefined,
      goal: form.goal || undefined,
      comment: form.comment.trim() || undefined,
      pageUrl: typeof window === "undefined" ? undefined : window.location.href,
      utm: getUtm(),
      createdAt: new Date().toISOString()
    };

    try {
      await submitLead(payload);
      trackEvent("lead_form_success");
      setStatus("success");
      setForm(initialState);
    } catch (error) {
      trackEvent("lead_form_error", {
        message: error instanceof Error ? error.message : "unknown"
      });
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="sectionPad leadBand" id="lead-form">
      <div className="container formGrid">
        <div>
          <p className="eyebrow">Заявка</p>
          <h2>{content.headline}</h2>
          <p className="bodyText">
            Оставьте контакты и короткий контекст. Этого достаточно, чтобы
            прислать детали встречи.
          </p>
        </div>

        <form className="leadForm" onSubmit={handleSubmit} noValidate>
          <label>
            {content.fields.name}
            <input
              autoComplete="name"
              required
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
            />
          </label>

          <label>
            {content.fields.phoneOrTelegram}
            <input
              autoComplete="tel"
              required
              value={form.phoneOrTelegram}
              onChange={(event) =>
                updateField("phoneOrTelegram", event.target.value)
              }
            />
          </label>

          <label>
            {content.fields.businessSector}
            <input
              required
              value={form.businessSector}
              onChange={(event) =>
                updateField("businessSector", event.target.value)
              }
            />
          </label>

          <label>
            {content.fields.revenueRange}
            <input
              value={form.revenueRange}
              onChange={(event) => updateField("revenueRange", event.target.value)}
            />
          </label>

          <label className="fullField">
            {content.fields.mainProblem}
            <textarea
              rows={3}
              value={form.mainProblem}
              onChange={(event) => updateField("mainProblem", event.target.value)}
            />
          </label>

          <label>
            {content.fields.goal}
            <select
              value={form.goal}
              onChange={(event) => updateField("goal", event.target.value)}
            >
              <option value="">Выберите вариант</option>
              {content.goalOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="fullField">
            {content.fields.comment}
            <textarea
              rows={3}
              value={form.comment}
              onChange={(event) => updateField("comment", event.target.value)}
            />
          </label>

          {status === "success" ? (
            <p className="formMessage successMessage">{content.successMessage}</p>
          ) : null}
          {status === "error" ? (
            <p className="formMessage errorMessage">{content.errorMessage}</p>
          ) : null}

          <button
            className="button primaryButton fullField"
            type="submit"
            disabled={isSubmitting || !isValid}
          >
            {isSubmitting ? "Отправляем..." : content.submitButton}
          </button>
        </form>
      </div>
    </section>
  );
}
