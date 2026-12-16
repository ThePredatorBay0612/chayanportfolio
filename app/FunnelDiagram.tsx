// A simplified, redrawn sketch of the JODO lead setup described on the One funnel page.
// Every label comes from facts on that page. It is not a screenshot of JODO's CRM.

function Box({ x, y, w, h, title, lines = [], tone }: { x: number; y: number; w: number; h: number; title: string; lines?: string[]; tone: string }) {
  const cx = x + w / 2;
  const top = y + h / 2 - (lines.length * 16) / 2 + 4;
  return (
    <g className={`fd-box ${tone}`}>
      <rect x={x} y={y} width={w} height={h} rx={14} />
      <text x={cx} y={top} className="fd-t">{title}</text>
      {lines.map((l, i) => <text key={l} x={cx} y={top + 18 + i * 16} className="fd-s">{l}</text>)}
    </g>
  );
}

const flow = (d: string, extra = "") => <path d={d} className={`fd-flow ${extra}`} markerEnd="url(#fd-arrow)" />;

export default function FunnelDiagram() {
  return (
    <figure className="fd">
      <svg viewBox="0 0 460 700" role="img" aria-labelledby="fd-title fd-desc">
        <title id="fd-title">How leads moved through JODO&apos;s funnel</title>
        <desc id="fd-desc">Leads from ads, the website and events land in HubSpot with UTM tracking. Automation workflows qualify them. Qualified leads are routed to sales or business development. Others go into email and push nurture journeys and are checked again. Everything reports into one set of numbers.</desc>
        <defs>
          <marker id="fd-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" className="fd-head" />
          </marker>
        </defs>

        {/* sources */}
        {[["Ads", 20], ["Website", 170], ["Events", 320]].map(([t, x]) => (
          <g key={t} className="fd-pill"><rect x={x as number} y={14} width={120} height={38} rx={19} /><text x={(x as number) + 60} y={38}>{t}</text></g>
        ))}
        {flow("M80 52 C80 80 200 72 200 98")}
        {flow("M230 52 L230 98")}
        {flow("M380 52 C380 80 260 72 260 98")}

        <Box x={60} y={100} w={340} h={80} title="HubSpot CRM" lines={["Moved over from LeadSquared", "UTMs on every lead"]} tone="ink" />
        {flow("M230 180 L230 222")}
        <Box x={110} y={224} w={240} h={66} title="Qualify" lines={["20+ automation workflows"]} tone="orange" />

        {/* branch */}
        {flow("M170 290 C170 320 117 318 117 348")}
        <text x={118} y={326} className="fd-l">Qualified</text>
        {flow("M290 290 C290 320 342 318 342 348")}
        <text x={350} y={326} className="fd-l">Not yet</text>

        <Box x={20} y={350} w={195} h={70} title="Route to an owner" lines={["Clear ownership"]} tone="green" />
        <Box x={245} y={350} w={195} h={92} title="Nurture" lines={["Email + push journeys", "5,000 to 10,000 contacts"]} tone="pink" />
        {flow("M440 396 C476 396 470 257 352 257", "loop")}
        <text x={412} y={240} className="fd-l">Check again</text>

        {flow("M90 420 L62 478")}
        {flow("M145 420 L178 478")}
        <Box x={14} y={480} w={96} h={48} title="Sales" tone="green" />
        <Box x={116} y={480} w={124} h={48} title="Business dev" tone="green" />

        {flow("M62 528 C62 560 170 560 190 588")}
        {flow("M178 528 L210 588")}
        {flow("M342 442 C342 520 290 540 270 588", "soft")}

        <Box x={60} y={590} w={340} h={92} title="One set of numbers" lines={["GA4 + Tag Manager conversions", "Dashboards in HubSpot,", "Power BI and Excel"]} tone="blue" />
      </svg>
      <figcaption>A simplified sketch of the setup, redrawn for this site. Not a screenshot of JODO&apos;s CRM.</figcaption>
    </figure>
  );
}
