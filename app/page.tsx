const roles = [
  {
    period: "2025 — 2026",
    title: "Product, Strategy & Marketing Manager",
    company: "JODO",
    location: "Bangalore, India",
    points: [
      "Built new acquisition channels across education segments, helping grow revenue from ~CAD 2.2M to ~CAD 3.9M.",
      "Led a payments app from positioning and pricing through launch, reaching 50,000+ downloads and ~CAD 1.5M+ in revenue.",
      "Validated Singapore expansion across 20 school opportunities and designed a higher-ticket go-to-market model.",
      "Digitized a manual KYC workflow to remove a five-hour merchant onboarding delay and improve activation.",
    ],
  },
  {
    period: "2022 — 2024",
    title: "Growth & Marketing Specialist",
    company: "GeekyAnts",
    location: "Bangalore, India",
    points: [
      "Expanded from technical content into SEO, demand generation, and enterprise GTM within two years.",
      "Partnered across leadership, product, and engineering to increase qualified pipeline by 200% while reducing acquisition cost by 15%.",
      "Built North American outreach that helped win 10+ US hospitality product engagements.",
      "Created 100+ technical and SEO articles, including a trend-led piece that generated 100+ SQLs and two client conversions.",
    ],
  },
  {
    period: "2021 — 2022",
    title: "Software Engineer",
    company: "LTIMindtree",
    location: "India",
    points: [
      "Built enterprise web applications and backend systems for a large US client using AEM, Linux shell, and Azure in Agile teams.",
    ],
  },
];

const capabilities = [
  {
    number: "01",
    title: "Growth strategy",
    copy: "Finding the market, channel, and message combinations that turn ambiguity into repeatable growth.",
    tags: ["Market expansion", "Demand generation", "Partnerships"],
  },
  {
    number: "02",
    title: "Product & GTM",
    copy: "Connecting customer insight, product decisions, pricing, and launch execution into one commercial story.",
    tags: ["Positioning", "Pricing", "Product launches"],
  },
  {
    number: "03",
    title: "Data & systems",
    copy: "Using analytics and technical fluency to diagnose friction, prioritize action, and measure what moved.",
    tags: ["Power BI", "Google Analytics", "Python & SQL"],
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <a className="monogram" href="#top" aria-label="Chayan, home">C<span>.</span></a>
        <div className="navLinks">
          <a href="#work">Work</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#about">About</a>
        </div>
        <a className="navCta" href="mailto:c.mba2027@ivey.ca">Let&apos;s talk</a>
      </nav>

      <section className="hero" id="top">
        <div className="eyebrow"><span /> Strategy · Growth · Product</div>
        <h1>I turn market<br />insight into <em>momentum.</em></h1>
        <div className="heroBottom">
          <p className="heroIntro">
            MBA candidate at Ivey with 4+ years of experience building growth channels,
            launching products, and shaping go-to-market strategy across fintech and technology.
          </p>
          <div className="heroActions">
            <a className="button primary" href="#work">Explore my work <span>↓</span></a>
            <a className="button textButton" href="/Chayan_Resume.pdf" target="_blank">View résumé ↗</a>
          </div>
        </div>
        <div className="heroRule" />
        <div className="proofGrid" aria-label="Career highlights">
          <div><strong>200%</strong><span>Qualified pipeline growth</span></div>
          <div><strong>50K+</strong><span>Product downloads</span></div>
          <div><strong>~$3.9M</strong><span>Revenue scale achieved</span></div>
          <div><strong>10+</strong><span>US engagements won</span></div>
        </div>
      </section>

      <section className="section darkSection" id="capabilities">
        <div className="sectionHead">
          <p className="sectionLabel">What I bring</p>
          <h2>Commercial thinking.<br /><em>Technical fluency.</em></h2>
        </div>
        <div className="capabilityGrid">
          {capabilities.map((capability) => (
            <article className="capabilityCard" key={capability.title}>
              <span className="cardNumber">{capability.number}</span>
              <h3>{capability.title}</h3>
              <p>{capability.copy}</p>
              <div className="tagList">
                {capability.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section workSection" id="work">
        <div className="sectionHead splitHead">
          <div>
            <p className="sectionLabel">Selected experience</p>
            <h2>Building at the edge<br />of <em>growth.</em></h2>
          </div>
          <p className="sideNote">A career spanning product, marketing, strategy, and engineering — with measurable outcomes at every step.</p>
        </div>
        <div className="timeline">
          {roles.map((role) => (
            <article className="role" key={role.company}>
              <p className="rolePeriod">{role.period}</p>
              <div className="roleIdentity">
                <h3>{role.title}</h3>
                <p>{role.company} <span>·</span> {role.location}</p>
              </div>
              <ul>
                {role.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section educationSection" id="about">
        <div className="educationCopy">
          <p className="sectionLabel">Education & leadership</p>
          <h2>Learning deeply.<br /><em>Leading widely.</em></h2>
          <p>
            I’m currently pursuing my MBA at Ivey Business School, supported by the Donald K. Johnson MBA Scholarship and the Richard Ivey MBA Excellence Award.
          </p>
        </div>
        <div className="educationCards">
          <article>
            <span>2026 — 2027</span>
            <h3>Ivey Business School</h3>
            <p>Master of Business Administration</p>
            <small>Western University · London, Canada</small>
          </article>
          <article>
            <span>2017 — 2021</span>
            <h3>JECRC</h3>
            <p>B.Tech, Information Technology</p>
            <small>Jaipur, India</small>
          </article>
          <article className="leadershipCard">
            <span>Community impact</span>
            <h3>10,000+ trees planted</h3>
            <p>Led a student social-impact club organizing environmental and fundraising initiatives across Jaipur.</p>
          </article>
        </div>
      </section>

      <section className="closing">
        <p className="sectionLabel">Now exploring</p>
        <h2>Ambitious problems.<br /><em>Meaningful growth.</em></h2>
        <p>I’m interested in strategy, product, and growth opportunities where sharp thinking meets hands-on execution.</p>
        <a className="button lightButton" href="mailto:c.mba2027@ivey.ca">Start a conversation <span>↗</span></a>
      </section>

      <footer>
        <a className="monogram footerMark" href="#top">C<span>.</span></a>
        <p>Strategy · Growth · Product</p>
        <div>
          <a href="mailto:c.mba2027@ivey.ca">Email</a>
          <a href="https://www.linkedin.com/in/chayan-d-269b48176" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
        <small>© 2026 Chayan</small>
      </footer>
    </main>
  );
}
