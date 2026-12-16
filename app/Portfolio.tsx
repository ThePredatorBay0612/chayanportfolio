"use client";

import { useEffect, useState } from "react";
import { cases, email, jobs, lenses, linkedin, posts, skills, type CaseStudy, type Lens } from "./data";

const lensKeys = Object.keys(lenses) as Lens[];
const lensFromHash = (): Lens => {
  const m = typeof location === "undefined" ? null : location.hash.match(/^#for-(\w+)$/);
  return m && m[1] in lenses ? (m[1] as Lens) : "all";
};

function Card({ c, i, lens }: { c: CaseStudy; i: number; lens: Lens }) {
  const fit = lens !== "all" && c.hats.includes(lens as Exclude<Lens, "all">);
  const cls = ["case", fit && i < 3 ? "top" : "", lens !== "all" && !fit ? "dim" : ""].join(" ");
  return (
    <article className={cls}>
      <div className="meta"><span className="k">{c.meta}</span>{fit && <span className="fit">Fits {lenses[lens].name}</span>}</div>
      <h3>{c.title}</h3>
      <div className="kpi">{c.kpis.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}</div>
      <div><h4>Context</h4><p>{c.context}</p></div>
      <div><h4>What I did</h4><ul>{c.did.map((d) => <li key={d}>{d}</li>)}</ul></div>
      {c.funnel && (
        <div className="funnel" aria-label="Singapore sales funnel">
          {c.funnel.map(([a, b, w]) => <div key={a}><i style={{ width: `${w}%` }} /><s>{b} {a}</s></div>)}
        </div>
      )}
      <div><h4>Result</h4><p>{c.result}</p></div>
      {c.lesson && <p className="learn">{c.lesson}</p>}
      {c.link && <a className="go" href={c.link[0]} target="_blank" rel="noreferrer">{c.link[1]} ↗</a>}
      <div className="tags">{c.hats.map((h) => <span key={h}>{lenses[h].name}</span>)}</div>
    </article>
  );
}

export default function Portfolio() {
  const [lens, setLens] = useState<Lens>("all");
  const [copied, setCopied] = useState("Copy email");

  useEffect(() => {
    const sync = () => setLens(lensFromHash());
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  const pick = (l: Lens) => {
    setLens(l);
    history.replaceState(null, "", l === "all" ? location.pathname : `#for-${l}`);
  };

  const rank = (c: CaseStudy) => { const i = c.hats.indexOf(lens as Exclude<Lens, "all">); return i < 0 ? 0 : 3 - i; };
  const list = lens === "all" ? cases : [...cases].sort((a, b) => rank(b) - rank(a));

  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied("Copied"); }
    catch { setCopied("Select the address above"); }
  };

  return (
    <>
      <nav>
        <div className="wrap">
          <a className="name" href="#top">Chayan D.</a>
          <div className="links"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#ivey">Ivey</a><a href="#writing">Writing</a><a href="#skills">Skills</a></div>
          <a className="btn" href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="l">
          <h1>Chayan D.</h1>
          <p className="lead">Ivey MBA candidate and former software engineer with 4+ years in fintech and B2B technology, across go-to-market, product, growth and sales.</p>
          <div className="status"><span>MBA, Ivey Business School, April 2027</span><span>Incoming Growth Associate Intern, CMA, January 2027</span><span>London, Ontario</span></div>
          <div className="lens">
            <p className="ask">What role are you hiring for?</p>
            <div className="chips">
              {lensKeys.map((k) => <button key={k} type="button" aria-pressed={k === lens} onClick={() => pick(k)}>{lenses[k].name}</button>)}
            </div>
            <p className="why" aria-live="polite">{lenses[lens].why}</p>
          </div>
          <div className="cta"><a className="btn fill" href="#work">See the work</a><a className="btn" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div>
        </div>
        <div className="r">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="me"><img src="/chayan-profile.jpg" alt="Portrait of Chayan" width={112} height={112} /><p>Technical enough to understand the product, commercial enough to sell it, and analytical enough to prove what worked.</p></div>
          <div className="nums">
            <div><b>10</b><span>schools closed in Singapore, a market JODO had never sold in</span></div>
            <div><b>1,500+</b><span>merchants acquired in six months by the four-person team I led</span></div>
            <div><b>100+</b><span>sales-qualified leads and five clients from one article I co-wrote</span></div>
          </div>
          <div className="route">
            <p>The route so far</p>
            <ol>
              <li><b>Engineering</b>L&amp;T Infotech, 2021</li>
              <li><b>Content &amp; growth</b>GeekyAnts, 2022</li>
              <li><b>Product &amp; GTM</b>JODO, 2025</li>
              <li><b>MBA</b>Ivey, 2026</li>
              <li><b>Growth</b>CMA, 2027</li>
            </ol>
          </div>
        </div>
      </header>

      <section className="band" id="work"><div className="wrap">
        <div className="head"><h2>Selected work</h2><p className="lead">{lens === "all" ? "Eight stories in one format: context, what I did, result. Pick a role above and the most relevant ones move to the top." : `Ordered for ${lenses[lens].name} roles. The best fits come first.`}</p></div>
        <div className="grid">{list.map((c, i) => <Card key={c.title} c={c} i={i} lens={lens} />)}</div>
      </div></section>

      <section className="band soft" id="experience"><div className="wrap">
        <div className="head"><h2>Experience</h2><p className="lead">From supporting systems at 80 sites for a national ministry to running go-to-market at a Tiger Global-backed fintech.</p></div>
        {jobs.map((j) => (
          <div className="job" key={j.title}>
            <div><p className="when">{j.when}</p></div>
            <div>
              <h3>{j.title}</h3><p className="k">{j.company}</p>
              {j.bullets.length > 0 && <ul>{j.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {j.note && <p className="note">{j.note}</p>}
            </div>
          </div>
        ))}
      </div></section>

      <section className="band" id="ivey"><div className="wrap">
        <div className="head"><h2>At Ivey, and before</h2><p className="lead">Ivey Business School, Western University. MBA expected April 2027.</p></div>
        <div className="cols">
          <div className="box"><span className="big">3.7</span><h3>MBA GPA</h3><p className="k">Donald K. Johnson MBA Scholarship<br />Richard Ivey MBA Excellence Award</p></div>
          <div className="box"><h3>Leadership</h3><ul><li>Director, Ivey Technology Club</li><li>Senator, Ivey DEI Club</li><li>Ivey leadership development programming</li></ul></div>
          <div className="box"><h3>SlimFast repositioning</h3><p>Team project. We ran 15 consumer interviews, analyzed segments and alternatives, and developed a new brand proposition.</p></div>
          <div className="box"><h3>Apple DCF valuation</h3><p>Projected free cash flows, estimated WACC and terminal value, and reached an intrinsic value per share.</p></div>
          <div className="box"><h3>B.Tech, Information Technology</h3><p>Jaipur Engineering College and Research Centre, 2017 to 2021. Built Atlas, a Python game, from scratch at an undergraduate hackathon.</p></div>
        </div>
      </div></section>

      <section className="band soft" id="writing"><div className="wrap">
        <div className="head"><h2>Writing</h2><p className="lead">100+ blogs and content assets and 10+ case studies, written with subject matter experts to turn software concepts into buyer-facing content. Several reached the top of organic search.</p></div>
        {posts.map(([t, d, u]) => <a className="post" key={u} href={u} target="_blank" rel="noreferrer"><h3>{t}</h3><span className="arrow">↗</span><p className="k">{d}</p></a>)}
        <p className="k after">Also curated two designed industry guides with designers: a 10-page hospitality technology whitepaper and the 32-page Future of Healthcare guide.</p>
      </div></section>

      <section className="band" id="skills"><div className="wrap">
        <div className="head"><h2>Toolkit</h2><p className="lead">The areas that matter most for the role you picked are marked.</p></div>
        {skills.map(([a, b, h]) => <div key={a} className={`sk ${h.includes(lens) ? "on" : ""}`}><b>{a}</b><p>{b}</p></div>)}
      </div></section>

      <section className="band soft" id="beyond"><div className="wrap">
        <div className="head"><h2>Beyond work</h2></div>
        <div className="cols">
          <div className="box"><h3>Growth Consultant, Art of Active Aging</h3><p className="k">Volunteer, Nov 2024 to Feb 2025</p><p>Advised a non-profit on growth, funding opportunities and outreach, using my B2B marketing experience.</p></div>
          <div className="box"><h3>Volunteer Coordinator, SOCH</h3><p className="k">2017 to 2021</p><p>Coordinated volunteers for blood donation camps, plantation drives, clothing drives and educational programs for orphanage children. Also mentored.</p></div>
          <div className="box"><h3>Interests</h3><p>Geopolitics and geography, sports analysis and blogging, mobile and PC gaming. English and Hindi, full professional proficiency.</p></div>
        </div>
      </div></section>

      <section className="band contact" id="contact"><div className="wrap">
        <h2>Hiring for growth, go-to-market, product or sales?</h2>
        <p className="lead">I&apos;m most useful where someone needs to own the outcome, especially in fintech and B2B software. The fastest way to reach me is email.</p>
        <p className="mail">{email}</p>
        <div className="row">
          <button className="btn fill" type="button" onClick={copy}>{copied}</button>
          <a className="btn" href={`mailto:${email}`}>Write an email</a>
          <a className="btn" href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div></section>
      <footer><span>© 2026 Chayan D.</span><span>London, Ontario, Canada</span></footer>
    </>
  );
}
