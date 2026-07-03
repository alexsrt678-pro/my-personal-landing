import { landingContent } from "@/data/content";

export function MeetingAgenda() {
  const content = landingContent.agenda;

  return (
    <section className="sectionPad" id="agenda">
      <div className="container">
        <div className="sectionHeader">
          <p className="eyebrow">Программа</p>
          <h2>{content.headline}</h2>
        </div>
        <div className="agendaList">
          {content.items.map((item, index) => (
            <article className="agendaItem" key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
