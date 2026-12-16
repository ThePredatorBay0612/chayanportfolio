"use client";

import { useEffect, useState } from "react";
import WorldMap from "./WorldMap";
import { Footer, Nav } from "./Chrome";
import { credentials, email, expeditions, faq, linkedin, route, skills, territories, tweets, twitter, writing, type Expedition, type Lens } from "./data";

const keys = Object.keys(territories) as Lens[];
const fromHash = (): Lens => {
  const m = typeof location === "undefined" ? null : location.hash.match(/^#for-(\w+)$/);
  return m && m[1] in territories ? (m[1] as Lens) : "all";
};

function Card({ e, lens, big }: { e: Expedition; lens: Lens; big: boolean }) {
  const fit = lens !== "all" && e.hats.includes(lens);
  const legs = e.where.slice(1).map((to) => ({ from: e.where[0], to, dashed: true }));
  return (
    <a href={`/work/${e.slug}`} className={`card ${big ? "big" : ""} ${lens !== "all" && !fit ? "dim" : ""}`}>
      <WorldMap className="mini" label={`Map for ${e.name}`} top={20} height={big ? 360 : 340} pins={e.where.map((at) => ({ at }))} legs={legs} />
      <div className="body">
        <p className="meta">{e.meta} · {e.year}</p>
        <h3>{e.name}</h3>
        <p className="title">{e.title}</p>
        <div className="kpi">{e.kpis.slice(0, big ? 3 : 2).map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}</div>
        <p className="go">{fit ? `Fits ${territories[lens].name} · ` : ""}Open the expedition →</p>
      </div>
    </a>
  );
}

export default function Atlas() {
  const [lens, setLens] = useState<Lens>("all");
  const [copied, setCopied] = useState("Copy email");
  useEffect(() => {
    const sync = () => setLens(fromHash());
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  const pick = (l: Lens) => { setLens(l); history.replaceState(null, "", l === "all" ? location.pathname : `#for-${l}`); };
  const rank = (e: Expedition) => (lens === "all" ? (e.featured ? 1 : 0) : e.hats.includes(lens as never) ? 4 - e.hats.indexOf(lens as never) : 0);
  const list = [...expeditions].sort((a, b) => rank(b) - rank(a));
  const copy = async () => { try { await navigator.clipboard.writeText(email); setCopied("Copied"); } catch { setCopied("Select it above"); } };

  return (
    <>
      <Nav />
      <header className="hero" id="top">
        <div className="wrap heroTop">
          <div className="intro">
            <p className="hello">Hi, I&apos;m Chayan.</p>
            <h1>I keep ending up in new territory.</h1>
            <p className="lead">Software engineer turned marketer turned product lead. 4+ years in fintech and B2B tech across go-to-market, product, growth and sales. Now an MBA candidate at Ivey, and a product co-founder of Social Rep.</p>
            <div className="lens">
              <p className="ask">What are you hiring for?</p>
              <div className="chips">
                {keys.map((k) => <button key={k} type="button" aria-pressed={k === lens} onClick={() => pick(k)}>{territories[k].name}</button>)}
              </div>
              <p className="why" aria-live="polite">{territories[lens].why}</p>
            </div>
          </div>
          <div className="passport" aria-label="Passport-style card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/chayan-profile.jpg" alt="Chayan smiling, in a blazer" width={400} height={400} />
            <dl>
              <div><dt>Name</dt><dd>Chayan D.</dd></div>
              <div><dt>Based in</dt><dd>London, Ontario</dd></div>
              <div><dt>Now</dt><dd>Ivey MBA, April 2027</dd></div>
              <div><dt>Next</dt><dd>Growth Associate Intern, CMA, Jan 2027</dd></div>
            </dl>
            <span className="stamp s1">Ivey<br />MBA &apos;27</span>
            <span className="stamp s2">Singapore<br />10 closed</span>
          </div>
        </div>
        <WorldMap
          className="big"
          label="Map of Chayan's route: Jaipur, Bangalore, Mumbai, New Delhi, Singapore, the US, London Ontario and Dublin"
          pins={[
            { at: "jaipur", label: "Jaipur", note: "2017. Code, a mic, a daily paper", side: "l" },
            { at: "delhi", label: "New Delhi", note: "DIDAC 2025", side: "t", minor: true },
            { at: "mumbai", label: "Mumbai", note: "The Hero MotoCorp pitch", side: "l", minor: true },
            { at: "bangalore", label: "Bangalore", note: "2022 to 2026. GeekyAnts, JODO", side: "b" },
            { at: "singapore", label: "Singapore", note: "10 schools, new market", side: "l" },
            { at: "usa", label: "US chains", note: "Olive Garden, Chipotle signed", side: "b", minor: true },
            { at: "london", label: "London, Ontario", note: "2026. Ivey MBA, Social Rep", side: "r" },
            { at: "dublin", label: "Dublin", note: "Social Rep's next city", side: "r" },
          ]}
          legs={[
            { from: "jaipur", to: "bangalore" },
            { from: "bangalore", to: "singapore", dashed: true },
            { from: "bangalore", to: "london" },
            { from: "london", to: "dublin", dashed: true },
          ]}
        />
      </header>

      <section className="band creds" aria-label="Where I've worked and studied">
        <div className="wrap grid4">
          {credentials.map((c) => (
            <div key={c.name} className="cred">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {c.logo ? <img src={c.logo} alt={c.name} className={c.dark ? "onDark" : ""} /> : <p className="word">{c.name}</p>}
              <p>{c.line}</p>
              {c.backers && <div className="backers"><span>Backed by</span>{c.backers.map((b) => <img key={b.alt} src={b.src} alt={b.alt} />)}</div>}
              {c.partners && <p className="small">{c.partners}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="band" id="expeditions"><div className="wrap">
        <div className="head"><h2>Expeditions</h2><p className="lead">{lens === "all" ? "Nine pieces of work, each told the same way: the mission, the route, what we found. Open any one for the full story." : `Sorted for ${territories[lens].name} roles. Best fits first.`}</p></div>
        <div className="cards">{list.map((e, i) => <Card key={e.slug} e={e} lens={lens} big={i < 4} />)}</div>
      </div></section>

      <section className="band paper" id="route"><div className="wrap">
        <div className="head"><h2>The route so far</h2><p className="lead">Every stop added a skill. None of them were the plan.</p></div>
        <ol className="route">
          {route.map((r) => (
            <li key={r.when}>
              <p className="when">{r.when}<span>{r.where}</span></p>
              <div><p>{r.what}</p>{r.points && <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>}</div>
            </li>
          ))}
        </ol>
      </div></section>

      <section className="band" id="ivey"><div className="wrap">
        <div className="head"><h2>At Ivey</h2><p className="lead">Ivey Business School, Western University. MBA expected April 2027.</p></div>
        <div className="ivey">
          <figure className="photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/atlas/sabre.jpg" alt="Chayan's team with the professor after the SABRE simulation" loading="lazy" />
            <figcaption>My team won our world in Ivey&apos;s three-day SABRE marketing simulation: 15 teams across six worlds.</figcaption>
          </figure>
          <div className="facts">
            <div className="fact"><b>3.7</b><span>MBA GPA</span></div>
            <ul>
              <li>Donald K. Johnson MBA Scholarship</li>
              <li>Richard Ivey MBA Excellence Award</li>
              <li>Director, Ivey Technology Club</li>
              <li>Senator, Ivey DEI Club</li>
              <li>Co-founder, Social Rep, our New Venture Project</li>
              <li>SlimFast repositioning: 15 consumer interviews and a new brand proposition, as a team</li>
              <li>Apple DCF valuation: free cash flows, WACC and terminal value</li>
            </ul>
          </div>
        </div>
      </div></section>

      <section className="band paper" id="field-notes"><div className="wrap">
        <div className="head"><h2>Field notes</h2><p className="lead">100+ published pieces. A few that earned their keep.</p></div>
        {writing.map(([t, d, u]) => <a className="post" key={u} href={u} target="_blank" rel="noreferrer"><h3>{t}</h3><span aria-hidden="true">↗</span><p>{d}</p></a>)}
      </div></section>

      <section className="band" id="before-you-ask"><div className="wrap">
        <div className="head"><h2>Before you ask</h2></div>
        <div className="faq">{faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</div>
      </div></section>

      <section className="band ink" id="off-the-map"><div className="wrap">
        <div className="head"><h2>Off the map</h2><p className="lead">The bits that don&apos;t fit on a résumé.</p></div>
        <div className="off">
          <div className="terrace">
            <h3>Terrace notes</h3>
            <p className="small">Manchester United, since forever. A few highlights from <a href={twitter} target="_blank" rel="noreferrer">@cdivisht</a>.</p>
            {tweets.map((t) => <a key={t.text} className="tweet" href={twitter} target="_blank" rel="noreferrer"><b>{t.text}</b><span>{t.context}</span><em>{t.when}</em></a>)}
          </div>
          <div className="bits">
            <div><b>East Zone winner</b><span>India Spells 2013, the HDFC Life Spell Bee. Words were my first obsession.</span></div>
            <div><b>100 to 500</b><span>people per crowd I&apos;ve emceed for. Zero boos.</span></div>
            <div><b>Edifier</b><span>The daily I started in college.</span></div>
            <div><b>Volunteering</b><span>Volunteer coordinator at SOCH for four years: blood donation camps, plantation and clothing drives, classes for orphanage children. Growth consultant for Art of Active Aging, a non-profit.</span></div>
            <div><b>Also</b><span>Geopolitics, geography, sports writing and gaming. English and Hindi.</span></div>
          </div>
        </div>
      </div></section>

      <section className="band" id="toolkit"><div className="wrap">
        <div className="head"><h2>Kit list</h2><p className="lead">What I pack for every expedition. Marked for the territory you picked.</p></div>
        {skills.map(([a, b, h]) => <div key={a} className={`sk ${h.includes(lens) ? "on" : ""}`}><b>{a}</b><p>{b}</p></div>)}
      </div></section>

      <section className="band red" id="contact"><div className="wrap">
        <h2>Got a territory that needs exploring?</h2>
        <p className="lead">Growth, go-to-market, product or sales, especially in fintech and B2B software. I&apos;m even better in conversation.</p>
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
