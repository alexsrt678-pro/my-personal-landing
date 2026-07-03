import { landingContent } from "@/data/content";

export function WhatGetsVisible() {
  const content = landingContent.visible;

  return (
    <section className="sectionPad">
      <div className="container">
        <div className="sectionHeader">
          <p className="eyebrow">Что видно</p>
          <h2>{content.headline}</h2>
        </div>

        <div className="cardGrid threeCols">
          {content.items.map((item) => (
            <article className="softCard visibilityCard" key={item}>
              <span className="checkMark" aria-hidden="true" />
              <p>{item}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
