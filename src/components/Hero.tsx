"use client";

import { landingContent } from "@/data/content";
import { trackEvent } from "@/lib/analytics";
import { ENABLE_PREMIUM_THEME } from "@/lib/featureFlags";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function HeroCopy() {
  const content = landingContent.hero;

  return (
    <div className="heroCopy">
      <p className="eyebrow">Бизнес-завтрак для собственников</p>
      <h1>{content.headline}</h1>
      <p className="lead">{content.subheadline}</p>

      {content.bullets.length > 0 ? (
        <ul className="heroBullets">
          {content.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}

      <div className="ctaRow">
        <button
          className="button primaryButton"
          type="button"
          onClick={() => {
            trackEvent("hero_cta_click", { target: "lead-form" });
            scrollToId("lead-form");
          }}
        >
          {content.primaryCta}
        </button>
        <button
          className="button ghostButton"
          type="button"
          onClick={() => {
            trackEvent("secondary_cta_click", { target: "examples" });
            scrollToId("examples");
          }}
        >
          {content.secondaryCta}
        </button>
      </div>
    </div>
  );
}

function HeroPreviewCard({ premium = false }: { premium?: boolean }) {
  return (
    <div
      className={premium ? "heroVisual premiumHeroPreview" : "heroVisual"}
      aria-label="Пример таблицы по заказам"
    >
      <div className="visualHeader">
        <span>Заказы / маржа</span>
        <strong>Июнь</strong>
      </div>
      <div className="miniTable">
        <div className="miniRow miniHead">
          <span>Заказ</span>
          <span>Чек</span>
          <span>Остаток</span>
          <span>Маржа</span>
        </div>
        {landingContent.toolDemo.rows.slice(0, 3).map((row) => (
          <div className="miniRow" key={row.object}>
            <span>{row.object}</span>
            <span>{row.check}</span>
            <span>{row.rest}</span>
            <span className={row.status === "Слабый" ? "riskText" : "goodText"}>
              {row.margin}
            </span>
          </div>
        ))}
      </div>
      <div className="visualNote">
        Теперь видно, какие заказы дают деньги, а какие только создают загрузку.
      </div>
    </div>
  );
}

export function HeroLegacy() {
  return (
    <section className="hero sectionPad">
      <div className="container heroGrid heroGridTextOnly">
        <HeroCopy />
        {/* Legacy preview kept for rollback, intentionally not rendered on the first screen. */}
      </div>
    </section>
  );
}

export function PremiumHeroVariantA() {
  return (
    <section className="hero sectionPad premiumHeroVariantA">
      <div className="premiumHeroGradient" aria-hidden="true" />
      <div className="container heroGrid heroGridTextOnly">
        <HeroCopy />
        {/* Premium preview variant kept for rollback, intentionally not rendered on the first screen. */}
      </div>
    </section>
  );
}

export function Hero() {
  if (!ENABLE_PREMIUM_THEME) {
    return <HeroLegacy />;
  }

  return <PremiumHeroVariantA />;
}
