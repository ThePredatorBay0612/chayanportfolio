"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Globe from "./Globe";
import { Footer, Nav } from "./Chrome";
import { clubs, email, expeditions, faq, linkedin, logoWall, notes, skills, territories, tweets, twitter, type Expedition, type Lens, type Note } from "./data";

const keys = Object.keys(territories) as Lens[];
const fromHash = (): Lens => {
  const m = typeof location === "undefined" ? null : location.hash.match(/^#for-(\w+)$/);
  return m && m[1] in territories ? (m[1] as Lens) : "all";
};

/** Counts up to a figure like "1,500+" the first time it scrolls into view. */
function Count({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const m = value.match(/^([^\d]*)([\d,]+)(.*)$/);
    const el = ref.current;
    if (!m || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = Number(m[2].replace(/,/g, ""));
    const fmt = (n: number) => m[1] + (m[2].includes(",") ? n.toLocaleString("en-US") : String(n)) + m[3];
    let raf = 0;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / 1400);
        setShown(fmt(Math.round(target * (1 - Math.pow(1 - t, 3)))));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

function Card({ e, lens, big }: { e: Expedition; lens: Lens; big: boolean }) {
  const fit = lens !== "all" && e.hats.includes(lens);
  const [n, label] = e.kpis[0];
  return (
    <a href={`/work/${e.slug}`} className={`card rv ${big ? "big" : ""} ${lens !== "all" && !fit ? "dim" : ""}`} style={{ "--tone": e.tone } as CSSProperties}>
      <div className={`poster ${e.cover ? "photo" : e.logos ? "wall" : "field"}`}>
        {e.cover ? <img src={e.cover} alt="" loading="lazy" /> : null}
        {!e.cover && e.logos ? <div className="clients">{e.logos.map((l) => <img key={l.alt} src={l.src} alt={l.alt} loading="lazy" />)}</div> : null}
        {e.brand ? <span className="brand"><img src={e.brand} alt="" /></span> : null}
        <span className="num"><b>{n}</b><small>{label}</small></span>
      </div>
      <div className="body">
        <p className="meta">{e.meta} · {e.year}</p>
        <h3>{e.name}</h3>
        <p className="title">{e.title}</p>
        <div className="hats">{e.hats.map((h) => <span key={h} className={`t-${h}`}>{territories[h].name}</span>)}</div>
        <p className="go">{fit ? `Fits ${territories[lens].name} · ` : ""}Open the expedition →</p>
      </div>
    </a>
  );
}

const kinds = ["All", "Blog", "Case study", "Video", "Guide"] as const;

function Notes() {
  const [kind, setKind] = useState<(typeof kinds)[number]>("All");
  const list = notes.filter((n) => kind === "All" || n.kind === kind);
  const ext = (n: Note) => n.href.startsWith("http");
  return (
    <>
      <div className="tabs" role="group" aria-label="Filter field notes">
        {kinds.map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{k === "All" ? "All" : k === "Case study" ? "Case studies" : `${k}s`}</button>)}
      </div>
      <div className="notes">
        {list.map((n) => (
          <a key={n.href + n.title} className={`note k-${n.kind.replace(" ", "")}`} href={n.href} {...(ext(n) ? { target: "_blank", rel: "noreferrer" } : {})}>
            <span className="th"><img src={n.thumb} alt="" loading="lazy" />{n.kind === "Video" ? <i className="play" aria-hidden="true">▶</i> : null}</span>
            <span className="kind">{n.kind} · {n.where}</span>
            <b>{n.title}</b>
            <span className="bl">{n.blurb}</span>
          </a>
        ))}
      </div>
    </>
  );
}

const stats: [string, string][] = [
  ["1,500+", "merchants in six months"],
  ["10", "schools closed in a new country"],
  ["100+", "sales-qualified leads from one article"],
  ["100,000+", "app downloads for Collect"],
  ["3", "household-name clients signed"],
];

export default function Atlas() {
  const [lens, setLens] = useState<Lens>("all");
  const [copied, setCopied] = useState("Copy email");
  useEffect(() => {
    const sync = () => setLens(fromHash());
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  // Fade sections in as they scroll into view.
  useEffect(() => {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const pick = (l: Lens) => { setLens(l); history.replaceState(null, "", l === "all" ? location.pathname : `#for-${l}`); };
  const rank = (e: Expedition) => (lens === "all" ? (e.featured ? 1 : 0) : e.hats.includes(lens as never) ? 4 - e.hats.indexOf(lens as never) : 0);
  const list = [...expeditions].sort((a, b) => rank(b) - rank(a));
  const copy = async () => { try { await navigator.clipboard.writeText(email); setCopied("Copied"); } catch { setCopied("Select it above"); } };
  const wall = [...logoWall, ...logoWall];

  return (
    <>
      <Nav />
      <header className="hero" id="top">
        <div className="wrap heroGrid">
          <div className="intro">
            <div className="hi">
              <span className="avatar"><img src="/chayan-profile.jpg" alt="Chayan smiling, in a blazer" width={400} height={400} /></span>
              <div><p className="hello">Hi, I&apos;m just Chayan.</p><p className="tag">No surname, no filler. Ivey MBA &apos;27 · ex-JODO, GeekyAnts</p></div>
            </div>
            <h1>I keep ending up in <em>new territory.</em></h1>
            <p className="lead">Engineer turned marketer turned product lead. 4+ years across go-to-market, product, growth and sales.</p>
            <div className="lens">
              <p className="ask">What are you hiring for?</p>
              <div className="chips">
                {keys.map((k) => <button key={k} type="button" className={`c-${k}`} aria-pressed={k === lens} onClick={() => pick(k)}>{territories[k].name}</button>)}
              </div>
              <p className="why" aria-live="polite">{territories[lens].why}</p>
            </div>
          </div>
          <Globe />
        </div>
      </header>

      <section className="marquee" aria-label="Organizations I've worked with">
        <div className="track">
          {wall.map((l, i) => (
            <span key={i} className={`logo ${l.dark ? "dark" : ""}`} aria-hidden={i >= logoWall.length}>
              <img src={l.src} alt={i < logoWall.length ? l.alt : ""} loading="lazy" />
              <small>{l.group}</small>
            </span>
          ))}
        </div>
      </section>

      <section className="stats" aria-label="Highlights">
        <div className="wrap">
          {stats.map(([n, s]) => <div key={s} className="rv"><b><Count value={n} /></b><span>{s}</span></div>)}
        </div>
      </section>

      <section className="band" id="expeditions"><div className="wrap">
        <div className="head rv"><h2>Expeditions</h2><p className="lead">{lens === "all" ? "Nine pieces of work. Open any one for the full story." : `Sorted for ${territories[lens].name} roles. Best fits first.`}</p></div>
        <div className="cards">{list.map((e, i) => <Card key={e.slug} e={e} lens={lens} big={i < 4} />)}</div>
      </div></section>

      <section className="band paper" id="route"><div className="wrap">
        <div className="head rv"><h2>The route so far</h2><p className="lead">Every stop added a skill. None of them were the plan.</p></div>
        <ol className="clubs">
          {clubs.map((c, i) => (
            <li key={c.org} className="rv" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className={`crest ${c.dark ? "dark" : ""}`}>{c.logo ? <img src={c.logo} alt={c.org} loading="lazy" /> : <b>{c.org}</b>}</span>
              <span className="when">{c.when}</span>
              <b className="org">{c.org}</b>
              <span className="role">{c.role}</span>
              <span className="about">{c.about}</span>
              <span className="line">{c.line}</span>
            </li>
          ))}
        </ol>
      </div></section>

      <section className="band ivey" id="ivey">
        <div className="wrap banner rv"><img src="/atlas/ivey-campus.jpg" alt="Ivey Business School, ranked the number one MBA program in Canada by the FT Global MBA 2026 ranking" loading="lazy" /></div>
        <div className="wrap iveyGrid">
          <div className="rv">
            <img className="crestBig" src="/atlas/logos/ivey-full.svg" alt="Ivey Business School" loading="lazy" />
            <h2>At Ivey</h2>
            <p className="lead">MBA, Ivey Business School, Western University. Expected April 2027.</p>
            <div className="gpa"><b><Count value="3.7" /></b><span>MBA GPA</span></div>
            <div className="pills">
              {["Donald K. Johnson MBA Scholarship", "Richard Ivey MBA Excellence Award", "Director, Ivey Technology Club", "Senator, Ivey DEI Club", "Co-founder, Social Rep", "SlimFast repositioning", "Apple DCF valuation"].map((p) => <span key={p}>{p}</span>)}
            </div>
          </div>
          <figure className="photo rv">
            <img src="/atlas/sabre.jpg" alt="Chayan's team with the professor after the SABRE simulation" loading="lazy" />
            <figcaption>My team won our world in Ivey&apos;s three-day SABRE marketing simulation: 15 teams across six worlds.</figcaption>
          </figure>
        </div>
      </section>

      <section className="band paper" id="field-notes"><div className="wrap">
        <div className="head rv"><h2>Field notes</h2><p className="lead">100+ published pieces, films and guides. A few that earned their keep.</p></div>
        <Notes />
      </div></section>

      <section className="band" id="before-you-ask"><div className="wrap">
        <div className="head rv"><h2>Before you ask</h2></div>
        <div className="faq">{faq.map((f, i) => <details key={f.q} className="rv" open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </div></section>

      <section className="band ink" id="off-the-map"><div className="wrap">
        <div className="head rv"><h2>Off the map</h2><p className="lead">The bits that don&apos;t fit on a résumé.</p></div>
        <div className="off">
          <div className="terrace rv">
            <h3>Terrace notes</h3>
            <p className="small">Manchester United, since forever. From <a href={twitter} target="_blank" rel="noreferrer">@cdivisht</a>.</p>
            {tweets.map((t) => <a key={t.text} className="tweet" href={twitter} target="_blank" rel="noreferrer"><b>{t.text}</b><span>{t.context}</span><em>{t.when}</em></a>)}
          </div>
          <div className="bits">
            <div className="rv spell"><img src="/atlas/logos/spellbee.png" alt="HDFC Life Spell Bee, India Spells 2013" loading="lazy" /><span><b>East Zone winner</b>India Spells 2013, the HDFC Life Spell Bee. Words were my first obsession.</span></div>
            <div className="rv"><b>100 to 500</b><span>people per crowd I&apos;ve emceed for. Zero boos.</span></div>
            <div className="rv"><b>Edifier</b><span>The daily I started in college.</span></div>
            <div className="rv"><b>4 years</b><span>volunteer coordinator at SOCH: blood donation camps, plantation drives, classes for children. Growth consultant for Art of Active Aging.</span></div>
            <div className="rv"><b>Also</b><span>Geopolitics, geography, sports writing and gaming.</span></div>
          </div>
        </div>
      </div></section>

      <section className="band" id="toolkit"><div className="wrap">
        <div className="head rv"><h2>Kit list</h2><p className="lead">Marked for the territory you picked.</p></div>
        <div className="kit">
          {skills.map(([a, b, h]) => (
            <div key={a} className={`sk rv ${h.includes(lens) ? "on" : ""}`}>
              <b>{a}</b>
              <div className="pills">{b.split(", ").map((x) => <span key={x}>{x}</span>)}</div>
            </div>
          ))}
        </div>
      </div></section>

      <section className="band red" id="contact"><div className="wrap">
        <h2>Got a territory that needs exploring?</h2>
        <p className="lead">Growth, go-to-market, product or sales, especially in fintech and B2B software.</p>
        <p className="mail">{email}</p>
        <div className="row">
          <button className="btn fill" type="button" onClick={copy}>{copied}</button>
          <a className="btn" href={`mailto:${email}`}>Write an email</a>
          <a className="btn" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div></section>
      <Footer />
    </>
  );
}
