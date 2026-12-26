"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES } from "../lib/content";

function Clip({ id }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, [id]);
  return <video ref={ref} key={id} src={`/clips/${id}.mp4`} poster={`/posters/${id}.jpg`} muted loop playsInline preload="none" aria-hidden="true" />;
}

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className="services" id="services">
      <div className="wrap services-grid">
        <div>
          <h2>What we make</h2>
          <ul className="service-list">
            {SERVICES.map((s, i) => (
              <li key={s.id} data-open={i === open}>
                <h3>
                  <button type="button" aria-expanded={i === open} aria-controls={`${s.id}-panel`} onClick={() => setOpen(i)}>
                    {s.title}
                  </button>
                </h3>
                <div id={`${s.id}-panel`} className="service-panel" hidden={i !== open}><p>{s.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="service-clip"><Clip id={SERVICES[open].id} /></div>
      </div>
    </section>
  );
}
