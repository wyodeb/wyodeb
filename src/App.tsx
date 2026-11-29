import { useEffect, useState } from "react";
import * as c from "./content";
import type { Line } from "./content";

export default function App() {
  const [serious, setSerious] = useState(false);
  const say = (l: Line) => (serious ? l.serious : l.joke);
  // Prerender bakes in the build year; the browser updates it to the real one on load.
  const [year, setYear] = useState(() => new Date().getFullYear());
  const years = year - c.CAREER_START;

  useEffect(() => {
    setYear(new Date().getFullYear());
    try {
      if (new URLSearchParams(location.search).get("mode") === "recruiter") setSerious(true);
    } catch {}
  }, []);

  return (
    <div className={serious ? "page serious" : "page"}>
      <header className="bar">
        <a href="/" className="mark">wyodeb</a>
        <button
          className="toggle"
          aria-pressed={serious}
          onClick={() => setSerious((s) => !s)}
          title="Removes the jokes. The page gets noticeably shorter"
        >
          <span className="knob" aria-hidden />
          Recruiter mode {serious ? "on" : "off"}
        </button>
      </header>

      <main>
        <section className="hero">
          <p className="kicker">
            Software Architect · Chișinău, Moldova
            {!serious && <> · emotionally attached to Rails</>}
          </p>
          <h1>Sergiu Beşliu</h1>
          <p className="lede">{say(c.hero)}</p>
          {serious && <p className="mode-note">Recruiter mode is on. Jokes have been removed to keep you safe</p>}
        </section>

        <section className="seen" aria-labelledby="seen-h">
          <div className="years" aria-hidden>
            <span className="num">{years}</span>
            <span className="unit">years of code</span>
          </div>
          <h2 id="seen-h">{serious ? "Experience" : "Yes, I have seen code."}</h2>
          <p>{say(c.seenCode)}</p>
          <p className="muted">{say(c.seenCodeCoda)}</p>

          <ul className="trivia">
            {c.trivia.map((t) => (
              <li key={t.tag}>
                <span className="tag">{t.tag}</span>
                <p>{say(t)}</p>
              </li>
            ))}
          </ul>

          <div className="cta">
            <p>{say(c.linkedinPitch)}</p>
            <a className="btn" href={c.LINKS.linkedin} rel="me noopener" target="_blank">
              Read the serious version on LinkedIn <span aria-hidden>→</span>
            </a>
          </div>
        </section>

        <section className="now" aria-labelledby="now-h">
          <h2 id="now-h">{serious ? "Currently" : "What I do now, on purpose"}</h2>
          <p>{say(c.tentyIntro)}</p>
          <a className="tenty" href={c.LINKS.tenty} target="_blank" rel="noopener">
            <span className="tenty-name">Tenty</span>
            <span className="tenty-tag">Agentic monitoring for your live apps</span>
            <span className="tenty-by">A product of Soft Signal SRL</span>
            <span className="tenty-url">tenty.dev ↗</span>
          </a>
          <p>{say(c.tentyBody)}</p>
          <p className="muted">{say(c.softSignal)}</p>
        </section>

        {!serious && (
          <section className="robots" aria-labelledby="robots-h">
            <h2 id="robots-h"><span className="prompt">$</span> cat note-to-machines.txt</h2>
            <p>{say(c.robotNote)}</p>
            <p className="files">
              <a href="/llms.txt">/llms.txt</a>
              <a href="/robots.txt">/robots.txt</a>
              <a href="/sitemap.xml">/sitemap.xml</a>
              <a href="/humans.txt">/humans.txt</a>
            </p>
          </section>
        )}

        <section className="contact" aria-labelledby="contact-h">
          <h2 id="contact-h">{serious ? "Contact" : "Talk to a human (me)"}</h2>
          <ul>
            <li><a href={c.LINKS.linkedin} rel="me noopener" target="_blank">LinkedIn</a><span>{serious ? "Full CV" : "where my CV wears a tie"}</span></li>
            <li><a href={c.LINKS.github} rel="me noopener" target="_blank">GitHub</a><span>{serious ? "Code" : "proof, with commit messages I regret"}</span></li>
            {c.LINKS.email && <li><a href={`mailto:${c.LINKS.email}`}>{c.LINKS.email}</a><span>{serious ? "Email" : "a human answers, eventually"}</span></li>}
            <li><a href={c.LINKS.tenty} target="_blank" rel="noopener">tenty.dev</a><span>{serious ? "My main project for now" : "the robot that pages you"}</span></li>
          </ul>
        </section>
      </main>

      <footer>
        <p>{say(c.footer)}</p>
        <p className="muted">© {year} Sergiu Beşliu</p>
      </footer>
    </div>
  );
}
