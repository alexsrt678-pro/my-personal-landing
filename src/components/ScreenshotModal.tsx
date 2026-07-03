"use client";

import { useEffect, useState } from "react";

type Screenshot = {
  src: string;
  caption: string;
  text: string;
};

type ScreenshotModalProps = {
  screenshots: readonly Screenshot[];
};

export function ScreenshotModal({ screenshots }: ScreenshotModalProps) {
  const [active, setActive] = useState<Screenshot | null>(null);

  useEffect(() => {
    if (!active) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(null);
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [active]);

  return (
    <>
      <div className="screenshotGrid">
        {screenshots.map((shot) => (
          <button
            className="screenshotCard"
            key={shot.caption}
            type="button"
            onClick={() => setActive(shot)}
          >
            <div className="reportMock" aria-hidden="true">
              <span />
              <span />
              <span />
              <b>{shot.caption}</b>
            </div>
            <strong>{shot.caption}</strong>
            <p>{shot.text}</p>
          </button>
        ))}
      </div>

      {active ? (
        <div
          className="modalOverlay"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={() => setActive(null)}
        >
          <div className="modalContent" onClick={(event) => event.stopPropagation()}>
            <button
              className="modalClose"
              type="button"
              aria-label="Закрыть"
              onClick={() => setActive(null)}
            >
              ×
            </button>
            <div className="reportMock largeReportMock">
              <span />
              <span />
              <span />
              <b>{active.caption}</b>
            </div>
            <h3>{active.caption}</h3>
            <p>{active.text}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
