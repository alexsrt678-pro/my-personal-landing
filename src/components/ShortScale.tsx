import { landingContent } from "@/data/content";

export function ShortScale() {
  return (
    <section className="sectionPad scaleBand">
      <div className="container scalePanel">
        <p className="eyebrow">Масштаб</p>
        <h2>{landingContent.shortScale.headline}</h2>
        <p>{landingContent.shortScale.text}</p>
      </div>
    </section>
  );
}
