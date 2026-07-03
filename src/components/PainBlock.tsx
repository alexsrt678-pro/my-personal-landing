import { landingContent } from "@/data/content";

export function PainBlock() {
  const content = landingContent.pain;

  return (
    <section className="sectionPad painSection">
      <div className="container">
        <div className="sectionHeader">
          <p className="eyebrow">Проблема</p>
          <h2>{content.headline}</h2>
          <p>{content.intro}</p>
        </div>

        <div className="cardGrid threeCols">
          {content.items.map((item) => (
            <article className="softCard" key={item}>
              <span className="checkMark" aria-hidden="true" />
              <p>{item}</p>
            </article>
          ))}
        </div>

        <p className="closingLine">{content.finalLine}</p>
      </div>
    </section>
  );
}
