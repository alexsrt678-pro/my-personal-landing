import { landingContent } from "@/data/content";

export function AboutExpert() {
  const content = landingContent.about;

  return (
    <section className="sectionPad">
      <div className="container aboutGrid">
        <div className="portraitPanel" aria-hidden="true">
          <span>АЕ</span>
        </div>
        <div>
          <p className="eyebrow">{content.headline}</p>
          <h2>{content.name}</h2>
          <p className="bodyText">{content.text}</p>
          <div className="numberGrid">
            {content.numbers.map((number) => (
              <div className="metricCard" key={number}>
                {number}
              </div>
            ))}
          </div>
          <p className="closingLine leftAligned">{content.finalLine}</p>
        </div>
      </div>
    </section>
  );
}
