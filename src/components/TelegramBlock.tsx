"use client";

import { landingContent } from "@/data/content";
import { trackEvent } from "@/lib/analytics";

export function TelegramBlock() {
  const content = landingContent.telegram;

  return (
    <section className="sectionPad telegramBand">
      <div className="container telegramGrid">
        <div>
          <p className="eyebrow">Telegram</p>
          <h2>{content.headline}</h2>
          <p>{content.text}</p>
        </div>
        <a
          className="button primaryButton"
          href={landingContent.telegramUrl}
          rel="noreferrer"
          target="_blank"
          onClick={() => trackEvent("telegram_click", { url: landingContent.telegramUrl })}
        >
          {content.cta}
        </a>
      </div>
    </section>
  );
}
