import Brief from "../components/Brief";
import Hero from "../components/Hero";
import { Wordmark } from "../components/Logo";
import Services from "../components/Services";
import { DEFAULT_MESSAGE, SITE, STEPS, whatsappLink } from "../lib/content";

export default function Home() {
  return (
    <>
      <header className="site-head wrap">
        <a href="/" aria-label="Boonifu Studios home"><Wordmark uid="head" /></a>
        <nav aria-label="Main">
          <a href="#services">What we make</a>
          <a href="#how">How it works</a>
          <a href="#start">Start your video</a>
        </nav>
      </header>
      <main>
        <Hero />
        <Services />
        <section className="how" id="how">
          <div className="wrap">
            <h2>How it works</h2>
            <ol>
              {STEPS.map((s) => (
                <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
              ))}
            </ol>
          </div>
        </section>
        <Brief />
      </main>
      <footer className="site-foot wrap">
        <Wordmark uid="foot" />
        <p>
          <a href={whatsappLink(DEFAULT_MESSAGE)}>WhatsApp {SITE.whatsappDisplay}</a>
          <a href={SITE.instagram}>Instagram</a>
        </p>
      </footer>
    </>
  );
}
