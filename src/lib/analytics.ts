export type AnalyticsEventName =
  | "hero_cta_click"
  | "secondary_cta_click"
  | "telegram_click"
  | "video_simple_play"
  | "video_report_play"
  | "lead_form_submit"
  | "lead_form_success"
  | "lead_form_error";

export function trackEvent(
  name: AnalyticsEventName,
  payload: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(
    new CustomEvent("landing:analytics", {
      detail: { name, payload }
    })
  );
}
