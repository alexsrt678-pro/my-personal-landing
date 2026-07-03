"use client";

import { type AnalyticsEventName, trackEvent } from "@/lib/analytics";
import { useState } from "react";

type VideoPreviewProps = {
  headline: string;
  text: string;
  src: string;
  poster: string;
  eventName: AnalyticsEventName;
};

export function VideoPreview({
  headline,
  text,
  src,
  poster,
  eventName
}: VideoPreviewProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <section className="sectionPad">
      <div className="container twoColumn videoGrid">
        <div>
          <p className="eyebrow">Видео</p>
          <h2>{headline}</h2>
          <p className="bodyText">{text}</p>
        </div>

        <div className="videoShell">
          {hasError ? (
            <div className="videoFallback">
              <span>Видео будет здесь</span>
              <p>Добавьте файл в {src}</p>
            </div>
          ) : (
            <video
              controls
              muted
              playsInline
              preload="none"
              poster={poster}
              onPlay={() => trackEvent(eventName, { src })}
              onError={() => setHasError(true)}
            >
              <source src={src} type="video/mp4" />
            </video>
          )}
        </div>
      </div>
    </section>
  );
}
