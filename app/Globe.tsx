"use client";
/* eslint-disable @next/next/no-img-element */

// A broadcast-style globe: the camera starts on the planet, swoops into the country,
// then the city, and lands on the venue with a lower-third card. Drag to spin it.

import { useEffect, useRef, useState } from "react";
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, MultiLineString, MultiPolygon } from "geojson";
import { feature, mesh } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import { tour, type Stop } from "./tour";

type Cam = { lon: number; lat: number; k: number };
type Level = "planet" | "country" | "city" | "venue";
type Seg = { dur: number; level: Level; at: (e: number) => Cam; leg?: boolean };
type World = { countries: Feature[]; borders: MultiLineString };

const HOLD = 5200;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const logLerp = (a: number, b: number, e: number) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * e);
const same = (a: Stop, b: Stop) => a.lon === b.lon && a.lat === b.lat;

function plan(from: Cam, prev: Stop | null, to: Stop): Seg[] {
  const hold: Seg = { dur: HOLD, level: "venue", at: () => ({ lon: to.lon, lat: to.lat, k: to.cityK }) };
  if (prev && same(prev, to)) return [{ dur: 500, level: "venue", at: () => ({ lon: to.lon, lat: to.lat, k: to.cityK }) }, hold];
  const segs: Seg[] = [];
  const inCountry = !!prev && prev.country === to.country;
  const mid = inCountry ? Math.min(to.countryK, from.k) : 1;
  let cam = { ...from };
  if (cam.k > mid * 1.01) {
    const c = { ...cam };
    segs.push({ dur: 1100, level: inCountry ? "country" : "planet", at: (e) => ({ lon: c.lon, lat: c.lat, k: logLerp(c.k, mid, e) }) });
    cam = { ...c, k: mid };
  }
  const dist = geoDistance([cam.lon, cam.lat], [to.lon, to.lat]);
  if (dist > 0.001) {
    const c = { ...cam };
    const ip = geoInterpolate([c.lon, c.lat], [to.lon, to.lat]);
    segs.push({ dur: 900 + dist * 650, level: inCountry ? "country" : "planet", leg: true, at: (e) => { const [lon, lat] = ip(e); return { lon, lat, k: c.k }; } });
  }
  if (mid < to.countryK * 0.99) segs.push({ dur: 1200, level: "country", at: (e) => ({ lon: to.lon, lat: to.lat, k: logLerp(mid, to.countryK, e) }) });
  const startK = Math.max(mid, to.countryK);
  segs.push({ dur: 1200, level: "city", at: (e) => ({ lon: to.lon, lat: to.lat, k: logLerp(startK, to.cityK, e) }) });
  segs.push(hold);
  return segs;
}

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [idx, setIdx] = useState(0);
  const [level, setLevel] = useState<Level>("planet");
  const [paused, setPaused] = useState(false);
  const api = useRef<{ go: (i: number) => void; pause: (p: boolean) => void } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let world: World | null = null;
    let lakes: MultiPolygon | null = null;
    fetch("/atlas/lakes.json").then((r) => r.json()).then((l: MultiPolygon) => { lakes = l; }).catch(() => {});
    const focus = new Map<string, Feature>();
    fetch("/atlas/globe.json").then((r) => r.json()).then((topo: Topology<{ countries: GeometryCollection<{ name?: string }> }>) => {
      const fc = feature(topo, topo.objects.countries) as FeatureCollection;
      world = { countries: fc.features, borders: mesh(topo, topo.objects.countries, (a, b) => a !== b) };
      for (const f of fc.features) { const n = (f.properties as { name?: string } | null)?.name; if (n) focus.set(n, f); }
    }).catch(() => {});

    const proj = geoOrthographic().clipAngle(90).precision(0.4);
    const path = geoPath(proj, ctx);
    const grat = geoGraticule10();

    let cam: Cam = reduce ? { lon: 15, lat: 28, k: 1 } : { lon: 20, lat: 18, k: 1 };
    let stop = reduce ? tour.length - 1 : 0;
    let lastStop: Stop | null = null;
    let segs: Seg[] = reduce ? [] : plan(cam, null, tour[0]);
    let segStart = performance.now() + 600;
    let legProgress = reduce ? 1 : 0;
    let isPaused = false;
    let curLevel: Level = reduce ? "venue" : "planet";
    let running = true;
    let raf = 0;
    let w = 0, h = 0, R = 0;
    setIdx(stop); setLevel(curLevel);

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(w, h) * 0.42;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const setLvl = (l: Level) => { if (l !== curLevel) { curLevel = l; setLevel(l); } };
    const go = (i: number) => {
      const target = tour[(i + tour.length) % tour.length];
      lastStop = tour[stop];
      stop = (i + tour.length) % tour.length;
      setIdx(stop);
      if (reduce) { cam = { lon: target.lon, lat: target.lat, k: target.countryK }; setLvl("venue"); return; }
      segs = plan(cam, lastStop, target);
      segStart = performance.now();
      legProgress = 0;
    };
    api.current = {
      go: (i) => { isPaused = false; setPaused(false); go(i); },
      pause: (p) => { isPaused = p; setPaused(p); if (!p) go(stop + 1); },
    };

    const visible = (lon: number, lat: number) => geoDistance([lon, lat], [cam.lon, cam.lat]) < Math.PI / 2 - 0.02;

    const draw = (now: number) => {
      const k = cam.k;
      proj.rotate([-cam.lon, -cam.lat]).scale(R * k).translate([w / 2, h / 2]);
      ctx.clearRect(0, 0, w, h);

      // Atmosphere glow when the planet is in view.
      if (k < 1.6) {
        const g = ctx.createRadialGradient(w / 2, h / 2, R * k * 0.9, w / 2, h / 2, R * k * 1.25);
        g.addColorStop(0, "rgba(88,180,255,.28)"); g.addColorStop(1, "rgba(88,180,255,0)");
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }
      const ocean = ctx.createRadialGradient(w / 2 - R * k * 0.35, h / 2 - R * k * 0.4, 0, w / 2, h / 2, R * k * 1.05);
      ocean.addColorStop(0, "#17456b"); ocean.addColorStop(1, "#0a1d31");
      ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = ocean; ctx.fill();
      ctx.beginPath(); path(grat); ctx.strokeStyle = "rgba(255,255,255,.07)"; ctx.lineWidth = 1; ctx.stroke();

      const here = tour[stop];
      if (world) {
        ctx.beginPath(); for (const f of world.countries) path(f);
        ctx.fillStyle = "#2c6f73"; ctx.fill();
        const hl = focus.get(here.country);
        if (hl && curLevel !== "planet") {
          // Strong at country level, fading as the camera closes in on the city.
          const depth = Math.log(Math.max(k, here.countryK) / here.countryK) / Math.log(here.cityK / here.countryK);
          ctx.beginPath(); path(hl);
          ctx.fillStyle = `rgba(255,91,77,${(0.85 - 0.6 * Math.min(1, depth)).toFixed(3)})`; ctx.fill();
        }
        if (lakes) { ctx.beginPath(); path(lakes); ctx.fillStyle = "#123a5c"; ctx.fill(); }
        ctx.beginPath(); path(world.borders); ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 0.7; ctx.stroke();
      }

      // The route so far.
      ctx.save();
      ctx.lineCap = "round"; ctx.strokeStyle = "#ffc24b"; ctx.lineWidth = 2.2;
      ctx.shadowColor = "rgba(255,194,75,.7)"; ctx.shadowBlur = 8;
      for (let i = 1; i <= stop; i++) {
        const a = tour[i - 1], b = tour[i];
        if (same(a, b)) continue;
        const p = i === stop ? legProgress : 1;
        if (p <= 0) continue;
        const ip = geoInterpolate([a.lon, a.lat], [b.lon, b.lat]);
        const n = 48, pts: [number, number][] = [];
        for (let j = 0; j <= n * p; j++) pts.push(ip(j / n));
        pts.push(ip(p));
        ctx.beginPath(); path({ type: "LineString", coordinates: pts }); ctx.stroke();
      }
      ctx.restore();

      // City dots, and pulsing rings on the current stop.
      const seen = new Set<string>();
      for (const s of tour) {
        const key = `${s.lon},${s.lat}`;
        if (seen.has(key) || !visible(s.lon, s.lat)) continue;
        seen.add(key);
        const xy = proj([s.lon, s.lat]);
        if (!xy) continue;
        const cur = same(s, here);
        if (cur) {
          for (let r = 0; r < 3; r++) {
            const ph = ((now / 1600 + r / 3) % 1);
            ctx.beginPath(); ctx.arc(xy[0], xy[1], 6 + ph * (curLevel === "planet" ? 18 : 34), 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255,255,255,${0.55 * (1 - ph)})`; ctx.lineWidth = 1.5; ctx.stroke();
          }
        }
        ctx.beginPath(); ctx.arc(xy[0], xy[1], cur ? 5.5 : 3, 0, Math.PI * 2);
        ctx.fillStyle = cur ? "#ffffff" : "rgba(255,255,255,.75)"; ctx.fill();
        if (cur) { ctx.lineWidth = 2.5; ctx.strokeStyle = "#ff5b4d"; ctx.stroke(); }
        if (cur && (curLevel === "city" || curLevel === "venue")) {
          ctx.font = "600 13px Inter, system-ui, sans-serif";
          ctx.fillStyle = "#fff";
          ctx.textBaseline = "middle";
          ctx.fillText(s.city.toUpperCase(), xy[0] + 16, xy[1] - 1);
        }
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!running) return;
      if (!isPaused && segs.length) {
        const seg = segs[0];
        const t = Math.min(1, Math.max(0, (now - segStart) / seg.dur));
        const e = seg.level === "venue" ? 1 : ease(t);
        cam = seg.at(e);
        if (seg.leg) legProgress = e;
        setLvl(seg.level);
        if (t >= 1) {
          segs.shift(); segStart = now;
          if (seg.leg) legProgress = 1;
          if (!segs.length) go(stop + 1 >= tour.length ? 0 : stop + 1);
        }
      }
      draw(now);
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!raf && running) raf = requestAnimationFrame(tick); };

    const io = new IntersectionObserver(([en]) => {
      running = en.isIntersecting;
      if (running) { segStart = performance.now() - 0; start(); }
    });
    io.observe(canvas);

    // Drag to spin.
    let drag: { x: number; y: number; lon: number; lat: number } | null = null;
    const down = (ev: PointerEvent) => {
      drag = { x: ev.clientX, y: ev.clientY, lon: cam.lon, lat: cam.lat };
      canvas.setPointerCapture(ev.pointerId);
      isPaused = true; setPaused(true);
    };
    const move = (ev: PointerEvent) => {
      if (!drag) return;
      const deg = 180 / (Math.PI * R * cam.k);
      cam = { ...cam, lon: drag.lon - (ev.clientX - drag.x) * deg, lat: Math.max(-70, Math.min(80, drag.lat + (ev.clientY - drag.y) * deg)) };
    };
    const up = () => { drag = null; };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    start();
    return () => {
      running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, []);

  const s = tour[idx];
  const crumbs: [Level, string][] = [["planet", "Earth"], ["country", s.country], ["city", s.city], ["venue", s.venue]];
  const depth = ["planet", "country", "city", "venue"].indexOf(level);
  const Card = s.href ? "a" : "div";

  return (
    <div className="globe" aria-label="Interactive globe of Chayan's route">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="bug"><i /> LIVE <span>The route</span></div>
      <ol className="crumbs" aria-hidden="true">
        {crumbs.map(([l, name], i) => <li key={l} className={i <= depth ? "on" : ""}>{name}</li>)}
      </ol>
      <Card className={`third ${level === "venue" ? "show" : ""}`} {...(s.href ? { href: s.href } : {})} aria-live="polite">
        
        {s.photo ? <img className="ph" src={s.photo} alt="" /> : null}
        {s.logo ? <span className={`lg ${s.chip ? "chip" : ""}`}><img src={s.logo} alt={s.venue} /></span> : null}
        <span className="txt">
          <small>{s.city} · {s.years}</small>
          <b>{s.venue}</b>
          <span>{s.role}</span>
        </span>
        {s.href ? <span className="more">Open →</span> : null}
      </Card>
      <div className="fixtures">
        <button type="button" className="pp" onClick={() => api.current?.pause(!paused)} aria-label={paused ? "Play the tour" : "Pause the tour"}>{paused ? "▶" : "❚❚"}</button>
        {tour.map((t, i) => (
          <button key={t.id} type="button" aria-label={`Fly to ${t.venue}, ${t.city}`} title={t.venue} aria-current={i === idx} onClick={() => api.current?.go(i)}>
            <span>{i + 1}</span>
          </button>
        ))}
      </div>
      <p className="hint">Drag to spin</p>
    </div>
  );
}
