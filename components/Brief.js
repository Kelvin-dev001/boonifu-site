"use client";

import { useState } from "react";
import { BUSINESSES, SITE, VIDEO_TYPES, whatsappLink } from "../lib/content";

const other = BUSINESSES.at(-1);

function message(business, type, product) {
  const who = business === other ? "I run a business" : `I run ${business}`;
  const what = product.trim() ? ` for ${product.trim()}` : "";
  return `Hi Boonifu, ${who} and I need ${type}${what}.`;
}

export default function Brief() {
  const [business, setBusiness] = useState(BUSINESSES[0]);
  const [type, setType] = useState(VIDEO_TYPES[0]);
  const [product, setProduct] = useState("");
  const send = (e) => {
    e.preventDefault();
    location.href = whatsappLink(message(business, type, product));
  };
  return (
    <section className="brief" id="start">
      <form className="wrap" onSubmit={send}>
        <h2>Start your video</h2>
        <p className="sentence">
          I run{" "}
          <select aria-label="Your business" value={business} onChange={(e) => setBusiness(e.target.value)}>
            {BUSINESSES.map((b) => <option key={b}>{b}</option>)}
          </select>{" "}
          and I need{" "}
          <select aria-label="The video you need" value={type} onChange={(e) => setType(e.target.value)}>
            {VIDEO_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>{" "}
          for{" "}
          <input aria-label="What you sell" placeholder="what you sell" value={product} maxLength={120} onChange={(e) => setProduct(e.target.value)} />
        </p>
        <button className="btn btn-navy" type="submit">Send on WhatsApp</button>
        <p className="brief-note">
          This opens WhatsApp with your message ready to send. You can also reach us at {SITE.whatsappDisplay}, or{" "}
          <a href={SITE.instagram}>send “AD” on Instagram</a>.
        </p>
      </form>
    </section>
  );
}
