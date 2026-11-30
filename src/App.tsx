import { useEffect, useState, type ReactNode } from "react";
import * as c from "./content";
import type { Line } from "./content";

type Phase = "pm" | "none" | "eng" | "now";

function phaseOf(y: number, current: number): Phase {
  if (y === current) return "now";
  if (y <= 2010) return "pm";
  if (y < 2013) return "none";
  return "eng";
}

const PHASE_LABEL: Record<Phase, string> = {
  pm: "project management",
  none: "no data",
  eng: "engineering",
  now: "now, ongoing",
};

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

function Section(props: { id: string; ro: string; en: string; title: string; className?: string; children: ReactNode }) {
  return (
    <section className={`sec ${props.className ?? ""}`} aria-labelledby={props.id}>
      <p className="secname">
        {props.ro} <span className="gloss" lang="en">{props.en}</span>
      </p>
      <div className="body">
        <h2 id={props.id}>{props.title}</h2>
        {props.children}
      </div>
    </section>
  );
}

export default function App() {
  const [serious, setSerious] = useState(false);
  const say = (l: Line) => (serious ? l.serious : l.joke);
  // Prerender bakes in the build year; the browser updates it to the real one on load.
  const [year, setYear] = useState(() => new Date().getFullYear());
  const years = year - c.CAREER_START;
  const strip = Array.from({ length: years + 1 }, (_, i) => c.CAREER_START + i);
  const byTag = (t: string) => c.trivia.find((x) => x.tag === t)!;
  const factors = c.trivia.filter((t) => t.tag !== "origins" && t.tag !== "education");

  useEffect(() => {
    setYear(new Date().getFullYear());
    try {
      if (new URLSearchParams(location.search).get("mode") === "recruiter") setSerious(true);
    } catch {}
  }, []);

  return (
    <div className={serious ? "page serious" : "page"}>
      <header className="docbar">
        <a href="/" className="mark">wyodeb</a>
        <span className="crumb">
          Postmortem / INC-{c.CAREER_START} / <span className="rev" key={String(serious)}>{serious ? "rev 2 · oficială" : "rev 1 · cu glume"}</span>
        </span>
        <button
          className="toggle"
          aria-pressed={serious}
          onClick={() => setSerious((s) => !s)}
          title="Removes the jokes. The page gets noticeably shorter"
        >
          <span className="box" aria-hidden="true" />
          Recruiter mode
        </button>
      </header>

      <main>
        <section className="incident" aria-labelledby="name">
          <p className="inc-id">INC-{c.CAREER_START}</p>
          <div className="title-row">
            <h1 id="name">Sergiu Beşliu</h1>
            <span className="state"><span className="pulse" aria-hidden="true" />În curs</span>
          </div>

          <dl className="meta">
            <div className="summary">
              <dt>Rezumat</dt>
              <dd>{say(c.hero)}</dd>
            </div>
            <div><dt>Stare</dt><dd>{say(c.doc.status)}</dd></div>
            <div><dt>Severitate</dt><dd>{say(c.doc.severity)}</dd></div>
            <div><dt>Durată</dt><dd><span className="num">{years}</span> years since {c.CAREER_START}</dd></div>
            <div><dt>Rol</dt><dd>{say(c.doc.role)}</dd></div>
            <div><dt>Locație</dt><dd>Chișinău, Moldova</dd></div>
            <div><dt>Versiune</dt><dd>{say(c.doc.version)}</dd></div>
            <div className="ai">
              <dt>Acțiune AI-1</dt>
              <dd>
                <a href={c.LINKS.tenty} target="_blank" rel="noopener">
                  <span>{say(c.doc.action)}</span>
                  <span className="ai-url">tenty.dev <Arrow /></span>
                </a>
              </dd>
            </div>
          </dl>

          <figure className="uptime">
            <ol aria-label={`Years ${c.CAREER_START} to ${year}`}>
              {strip.map((y, i) => {
                const p = phaseOf(y, year);
                return (
                  <li
                    key={y}
                    tabIndex={0}
                    className={`bar ${p}`}
                    style={{ animationDelay: `${i * 28}ms` }}
                    data-tip={`${y} · ${PHASE_LABEL[p]}`}
                    aria-label={`${y}: ${PHASE_LABEL[p]}`}
                  />
                );
              })}
            </ol>
            <figcaption>
              <span className="axis">{c.CAREER_START}</span>
              <span className="legend">
                <span className="li"><span className="k pm" />management</span>
                <span className="li"><span className="k eng" />engineering</span>
                <span className="li"><span className="k none" />fără date</span>
                <span className="li"><span className="k now" />acum</span>
              </span>
              <span className="axis">{year}</span>
            </figcaption>
          </figure>
        </section>

        <Section id="impact-h" ro="Impact" en="what it touched" title={say(c.doc.impact)}>
          <p>{say(c.seenCode)}</p>
          <p className="muted">{say(c.seenCodeCoda)}</p>
        </Section>

        <Section id="factors-h" ro="Factori" en="contributing" title={say(c.doc.factors)}>
          <dl className="factors">
            {factors.map((t) => (
              <div key={t.tag}>
                <dt>{t.tag}</dt>
                <dd>{say(t)}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="timeline-h" ro="Cronologie" en="timeline" title={say(c.doc.timeline)}>
          <ol className="timeline">
            <li className="pm"><time dateTime="2006">2006</time><p>{say(byTag("origins"))}</p></li>
            <li className="eng"><time dateTime="2013">2013</time><p>{say(c.doc.engineering)}</p></li>
            <li className="eng"><time dateTime="2023">2023</time><p>{say(byTag("education"))}</p></li>
            <li className="now"><time dateTime={String(year)}>acum</time><p>{say(c.tentyIntro)}</p></li>
          </ol>
        </Section>

        <Section id="actions-h" ro="Acțiuni" en="action items" title={say(c.doc.actions)}>
          <ol className="tickets">
            <li>
              <span className="t-id">AI-1</span>
              <div className="t-body">
                <h3>Tenty</h3>
                <p className="t-tag">Agentic monitoring for your live apps</p>
                <p>{say(c.tentyBody)}</p>
                <a className="go" href={c.LINKS.tenty} target="_blank" rel="noopener">
                  Open tenty.dev <Arrow />
                </a>
                <p className="muted small">{say(c.softSignal)}</p>
              </div>
              <span className="t-state">Activ</span>
            </li>
            <li>
              <span className="t-id">AI-2</span>
              <div className="t-body">
                <p>{say(c.linkedinPitch)}</p>
                <a className="quiet" href={c.LINKS.linkedin} rel="me noopener" target="_blank">
                  Read the serious version on LinkedIn <Arrow />
                </a>
              </div>
              <span className="t-state">Deschis</span>
            </li>
          </ol>
        </Section>

        <Section id="contact-h" ro="Escaladare" en="escalation" title={say(c.doc.escalation)}>
          <ul className="contacts">
            <li><a href={c.LINKS.linkedin} rel="me noopener" target="_blank">LinkedIn</a><span>{serious ? "Full CV" : "where my CV wears a tie"}</span></li>
            <li><a href={c.LINKS.github} rel="me noopener" target="_blank">GitHub</a><span>{serious ? "Code" : "proof, with commit messages I regret"}</span></li>
            {c.LINKS.email && <li><a href={`mailto:${c.LINKS.email}`}>{c.LINKS.email}</a><span>{serious ? "Email" : "a human answers, eventually"}</span></li>}
            <li><a href={c.LINKS.tenty} target="_blank" rel="noopener">tenty.dev</a><span>{serious ? "My main project for now" : "the robot that pages you"}</span></li>
          </ul>
        </Section>

        {!serious && (
          <Section id="robots-h" ro="Anexa A" en="for machines" title="Note to machines" className="appendix">
            <p>{say(c.robotNote)}</p>
            <p className="files">
              <a href="/llms.txt">/llms.txt</a>
              <a href="/robots.txt">/robots.txt</a>
              <a href="/sitemap.xml">/sitemap.xml</a>
              <a href="/humans.txt">/humans.txt</a>
            </p>
          </Section>
        )}
      </main>

      <footer className="foot">
        <p>{say(c.footer)}</p>
        <p>© {year} Sergiu Beşliu · a blameless postmortem</p>
      </footer>
    </div>
  );
}
