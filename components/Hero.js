"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_MESSAGE, FILMS, whatsappLink } from "../lib/content";
import { Eyes } from "./Logo";

const PREVIEW_MS = 5000;

/** The eyes watch whichever ad is playing. One ad plays at a time. */
export default function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [film, setFilm] = useState(null);
  const eyes = useRef(null);
  const strip = useRef(null);
  const cards = useRef([]);
  const videos = useRef([]);
  const dialog = useRef(null);
  const held = useRef(false);

  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);

  const aim = useCallback(() => {
    const card = cards.current[active];
    if (!card || !eyes.current) return;
    const e = eyes.current.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    const dx = c.left + c.width / 2 - (e.left + e.width / 2);
    const dy = c.top + c.height / 2 - (e.top + e.height / 2);
    const d = Math.hypot(dx, dy) || 1;
    setLook({ x: (dx / d) * 26, y: (dy / d) * 26 });
  }, [active]);

  useEffect(() => {
    aim();
    addEventListener("resize", aim);
    return () => removeEventListener("resize", aim);
  }, [aim]);

  // Play the active preview only.
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && playing && !film) v.play().catch(() => {});
      else v.pause();
    });
  }, [active, playing, film]);

  // On wide screens every ad is visible, so take turns. On phones, scrolling chooses.
  useEffect(() => {
    if (!playing || film) return;
    const id = setInterval(() => {
      const el = strip.current;
      const scrolls = el && el.scrollWidth > el.clientWidth + 8;
      if (!held.current && !scrolls) setActive((a) => (a + 1) % FILMS.length);
    }, PREVIEW_MS);
    return () => clearInterval(id);
  }, [playing, film, active]);

  const onScroll = () => {
    const el = strip.current;
    if (el.scrollWidth <= el.clientWidth + 8) return;
    // Map scroll progress to a card so the first and last can both be reached.
    const p = el.scrollLeft / (el.scrollWidth - el.clientWidth);
    const next = Math.round(p * (FILMS.length - 1));
    if (next === active) aim();
    else setActive(next);
  };

  const open = (f) => {
    setFilm(f);
    dialog.current.showModal();
  };

  return (
    <section className="hero" id="work">
      <div className="hero-top wrap">
        <div className="hero-copy">
          <h1>Animated ads and explainers that help your business sell.</h1>
          <p>People scroll past photos and posters. We turn what you sell into a video they stop for.</p>
          <a className="btn btn-yellow" href={whatsappLink(DEFAULT_MESSAGE)}>Start your video on WhatsApp</a>
        </div>
        <div className="hero-eyes" ref={eyes}><Eyes look={look} uid="hero" /></div>
      </div>

      <ul
        className="strip"
        ref={strip}
        onScroll={onScroll}
        onPointerLeave={() => { held.current = false; }}
      >
        {FILMS.map((f, i) => (
          <li key={f.id} ref={(el) => { cards.current[i] = el; }}>
            <button
              type="button"
              className="film"
              data-active={i === active}
              onClick={() => open(f)}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                held.current = true;
                setActive(i);
              }}
              onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setActive(i); }}
              aria-label={`Watch with sound: ${f.about}, ${f.kind} for ${f.client}`}
            >
              <video
                ref={(el) => { videos.current[i] = el; }}
                src={`/clips/${f.id}.mp4`}
                poster={`/posters/${f.id}.jpg`}
                muted loop playsInline preload="none" tabIndex={-1}
              />
              <span className="play" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
              </span>
            </button>
            <p className="film-label"><strong>{f.kind}</strong>{f.about}</p>
          </li>
        ))}
      </ul>
      <div className="wrap strip-foot">
        <p>Choose a video to watch it with sound.</p>
        <button type="button" className="quiet" onClick={() => setPlaying((p) => !p)}>
          {playing ? "Pause previews" : "Play previews"}
        </button>
      </div>

      <dialog
        ref={dialog}
        className={film?.wide ? "viewer wide" : "viewer"}
        aria-label={film ? `${film.kind} for ${film.client}` : "Video"}
        onClose={() => setFilm(null)}
        onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}
      >
        {film && (
          <div className="viewer-in">
            <video src={`/films/${film.id}.mp4`} controls autoPlay playsInline />
            <div className="viewer-bar">
              <p><strong>{film.kind}</strong>{film.client}</p>
              <button type="button" className="btn btn-yellow" onClick={() => dialog.current.close()}>Close</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
