import { landingContent } from "@/data/content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footerGrid">
        <p>{landingContent.footer.text}</p>
        <nav aria-label="Ссылки в подвале">
          <a href={landingContent.telegramUrl}>Telegram</a>
          <a href="/privacy">Политика конфиденциальности</a>
        </nav>
      </div>
    </footer>
  );
}
