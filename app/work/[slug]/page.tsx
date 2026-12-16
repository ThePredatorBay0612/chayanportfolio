/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorldMap from "../../WorldMap";
import YouTube from "../../YouTube";
import FunnelDiagram from "../../FunnelDiagram";
import { Footer, Nav } from "../../Chrome";
import { expeditions, territories } from "../../data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = expeditions.find((x) => x.slug === slug);
  return e ? { title: `${e.name}: ${e.title} | Chayan D.`, description: e.result } : {};
}

export default async function Expedition({ params }: Props) {
  const { slug } = await params;
  const i = expeditions.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const e = expeditions[i];
  const next = expeditions[(i + 1) % expeditions.length];
  const legs = e.where.slice(1).map((to) => ({ from: e.where[0], to, dashed: true }));
  return (
    <>
      <Nav />
      <main className="exp">
        <header className="expHead">
          <div className="wrap">
            <a className="back" href="/#expeditions">← All expeditions</a>
            <p className="meta">{e.meta} · {e.year}</p>
            <h1>{e.name}</h1>
            <p className="lead big">{e.title}</p>
            <div className="tags">{e.hats.map((h) => <a key={h} className={`t-${h}`} href={`/#for-${h}`}>{territories[h].name}</a>)}</div>
          </div>
          <WorldMap className="strip" label={`Map for ${e.name}`} top={20} height={340} pins={e.where.map((at) => ({ at }))} legs={legs} />
        </header>

        <section className="band"><div className="wrap">
          <div className="kpi large">{e.kpis.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}</div>
          <div className="story">
            <div className="text">
              <h2>The mission</h2><p>{e.context}</p>
              <h2>The route</h2><ul>{e.did.map((d) => <li key={d}>{d}</li>)}</ul>
              {e.funnel && (
                <div className="funnel" aria-label="Sales funnel">
                  {e.funnel.map(([a, b, w]) => <div key={a}><i style={{ width: `${w}%` }} /><s>{b} {a}</s></div>)}
                </div>
              )}
              <h2>What we found</h2><p>{e.result}</p>
              {e.lesson && <p className="lesson">Field note: {e.lesson}</p>}
              {e.quote && <blockquote><p>&ldquo;{e.quote.text}&rdquo;</p><cite>{e.quote.href ? <a href={e.quote.href} target="_blank" rel="noreferrer">{e.quote.who}</a> : e.quote.who}</cite></blockquote>}
              {e.links && <div className="row">{e.links.map(([u, t]) => <a key={u} className="btn" href={u} target="_blank" rel="noreferrer">{t} ↗</a>)}</div>}
            </div>
            <aside className="media">
              {e.diagram === "funnel" && <FunnelDiagram />}
              {e.video && (
                <figure className="phone">
                  <video src={e.video.src} poster={e.video.poster} autoPlay muted loop playsInline preload="metadata" aria-label={e.video.caption} />
                  <figcaption>{e.video.caption}</figcaption>
                </figure>
              )}
              {e.logos && <div className="logos">{e.logos.map((l) => <img key={l.src} src={l.src} alt={l.alt} loading="lazy" />)}</div>}
              {e.youtube?.map((y) => <YouTube key={y.id} {...y} />)}
              {e.images?.map((im) => <figure key={im.src} className="img"><img src={im.src} alt={im.alt} loading="lazy" /><figcaption>{im.caption}</figcaption></figure>)}
            </aside>
          </div>
        </div></section>

        <section className="band paper"><div className="wrap nextExp">
          <a href={`/work/${next.slug}`}><span>Next expedition</span><b>{next.name}</b><em>{next.title} →</em></a>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
