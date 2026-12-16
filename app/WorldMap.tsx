import { graticule, land, MAP_W } from "./mapData";
import { places, type Place } from "./data";

// Same equirectangular projection the land outline was generated with:
// longitude -100..120 across MAP_W, latitude 62 at the top.
const K = MAP_W / 220;
export const project = (lon: number, lat: number): [number, number] => [(lon + 100) * K, (62 - lat) * K];

type Pin = { at: Place; label?: string; note?: string; side?: "l" | "r" | "t" | "b"; minor?: boolean };
type Leg = { from: Place; to: Place; dashed?: boolean };

export default function WorldMap({ pins, legs, top = 0, height = 380, className = "", label }: {
  pins: Pin[]; legs: Leg[]; top?: number; height?: number; className?: string; label: string;
}) {
  const pt = (p: Place) => project(places[p].lon, places[p].lat);
  const arc = ({ from, to }: Leg) => {
    const [x1, y1] = pt(from), [x2, y2] = pt(to);
    const d = Math.hypot(x2 - x1, y2 - y1);
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - d * 0.28;
    return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };
  return (
    <figure className={`map ${className}`} aria-label={label} style={{ aspectRatio: `${MAP_W} / ${height}` }}>
      <svg viewBox={`0 ${top} ${MAP_W} ${height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path className="grat" d={graticule} />
        <path className="land" d={land} />
        {legs.map((l, i) => <path key={i} className={l.dashed ? "leg dash" : "leg"} style={{ animationDelay: `${0.3 + i * 0.45}s` }} d={arc(l)} pathLength={1} />)}
      </svg>
      {pins.map((p) => {
        const [x, y] = pt(p.at);
        return (
          <div key={p.at + (p.label ?? "")} className={`pin ${p.side ?? "r"} ${p.minor ? "minor" : ""}`} style={{ left: `${((x / MAP_W) * 100).toFixed(2)}%`, top: `${(((y - top) / height) * 100).toFixed(2)}%` }}>
            <i />
            {p.label && <span><b>{p.label}</b>{p.note && <em>{p.note}</em>}</span>}
          </div>
        );
      })}
    </figure>
  );
}
