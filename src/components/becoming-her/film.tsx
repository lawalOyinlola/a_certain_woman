"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CrownCircle } from "@/components/site/crown-circle";
import {
  filmCaptions,
  filmSrc,
  filmStill,
  spokenLength,
  type Film as FilmData,
} from "@/lib/data/becoming-her-films";
import { cn } from "@/lib/utils";

/**
 * A film that plays where it stands. Only the still is downloaded until
 * someone presses play (`preload="none"`), because many visitors are on
 * mobile data. Starting one film pauses any other.
 *
 * The picture carries the section, so the only words are the title, and
 * `caption={false}` drops that too when the section heading already says it.
 */
export function Film({
  film,
  sizes,
  caption = true,
  className,
}: {
  film: FilmData;
  sizes: string;
  caption?: boolean;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    if (failed) video.load();
    setFailed(false);
    setStarted(true);
    // Called inside the click, so browsers allow sound. If one still refuses,
    // the native controls are already on screen.
    void video.play().catch(() => {});
    // The play button is about to disappear, so keep keyboard focus here.
    video.focus({ preventScroll: true });
  };

  const pauseOthers = () => {
    document
      .querySelectorAll<HTMLVideoElement>("video[data-bh-film]")
      .forEach((other) => {
        if (other !== videoRef.current) other.pause();
      });
  };

  return (
    <figure id={`film-${film.id}`} className={cn("acw-bh-film", className)}>
      <div
        className="acw-bh-film-frame"
        data-bh-open
        data-started={started || undefined}
      >
        <video
          ref={videoRef}
          data-bh-film
          src={filmSrc(film.id)}
          controls={started}
          preload="none"
          playsInline
          tabIndex={started ? 0 : -1}
          aria-label={film.title}
          onPlay={pauseOthers}
          onError={() => {
            setStarted(false);
            setFailed(true);
          }}
        >
          <track
            kind="captions"
            src={filmCaptions(film.id)}
            srcLang="en"
            label="English"
          />
        </video>
        <button
          type="button"
          className="acw-bh-film-cover"
          onClick={play}
          aria-label={`Play film: ${film.title}, ${spokenLength(film.seconds)}`}
          inert={started}
        >
          <Image src={filmStill(film.id)} alt="" fill sizes={sizes} />
          <span className="acw-bh-film-play" aria-hidden>
            <CrownCircle decorative withCrown={false} />
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.2v13.6L19 12z" />
            </svg>
          </span>
        </button>
      </div>
      {caption && <figcaption>{film.title}</figcaption>}
      <p role="status" className="acw-bh-film-error">
        {failed &&
          "The film did not load. Check your connection, then press play again."}
      </p>
    </figure>
  );
}
