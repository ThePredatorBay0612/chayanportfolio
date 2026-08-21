const milestones = [
  {
    period: "2013", icon: "ABC", type: "Achievement", title: "Words won early",
    company: "HDFC Life Spell Bee", copy: "East Zone Winner at India Spells 2013 — an early obsession with language, ideas and competition.",
    stats: ["East Zone Winner"], skills: ["Wordplay", "Communication", "Competition"],
  },
  {
    period: "2017–2021", icon: "IT", type: "Education", title: "B.Tech, Information Technology",
    company: "JECRC · Jaipur", copy: "Built the technical foundation for understanding how products, systems and engineering teams work.",
    stats: ["4-year degree"], skills: ["Python", "SQL", "Web development"],
  },
  {
    period: "Sep 2021–Jul 2022", icon: "</>", type: "Engineering", title: "Software Engineer",
    company: "LTIMindtree", copy: "Built enterprise web applications and backend systems for a large US client in Agile teams.",
    stats: ["US enterprise client"], skills: ["AEM", "Linux shell", "Azure", "Agile"],
  },
  {
    period: "Aug 2022–Nov 2024", icon: "↗", type: "Growth", title: "Growth & Marketing Specialist",
    company: "GeekyAnts", copy: "Progressed from technical content into SEO, demand generation and enterprise GTM in two years.",
    stats: ["200% pipeline growth", "15% lower CAC", "10+ US wins", "100+ articles"], skills: ["SEO", "Demand generation", "Enterprise GTM", "Google Ads"],
  },
  {
    period: "Feb 2025–Feb 2026", icon: "▶", type: "Product & strategy", title: "Product, Strategy & Marketing Manager",
    company: "Jodo", copy: "Built acquisition channels, launched a payments product and validated an international expansion model.",
    stats: ["CAD 2.2M → 3.9M", "30% → 98% collection", "50K+ launch downloads", "20 SG opportunities"], skills: ["Product strategy", "Pricing", "GTM", "CleverTap"],
  },
  {
    period: "2026–2027", icon: "MBA", type: "Next chapter", title: "MBA Candidate",
    company: "Ivey Business School", copy: "Sharpening the strategy, leadership and decision-making skills behind the next stage of the journey.",
    stats: ["2 merit awards"], skills: ["Strategy", "Leadership", "Case method"],
  },
];

const articles = [
  { title: "How Flutter and ChatGPT Will Change App Development", topic: "AI × product", image: "/blog-flutter-chatgpt.png", href: "https://geekyants.com/blog/how-flutter-and-chatgpt-will-change-app-development" },
  { title: "The Advantages of GeekyAnts Being Vercel Partners", topic: "Partnerships", image: "/blog-vercel.png", href: "https://geekyants.com/blog/what-are-the-advantages-of-geekyants-being-vercel-partners" },
  { title: "Build and Automate with GeekyAnts", topic: "Automation", image: "/blog-automation.png", href: "https://geekyants.com/blog/build-and-automate-with-geekyants" },
];

export default function Home() {
  return (
    <main id="top">
      <nav className="nav" aria-label="Primary navigation">
        <a className="mark" href="#top" aria-label="Chayan, home">CD</a>
        <div className="navLinks">
          <a href="#story">Story</a><a href="#work">Work</a><a href="#writing">Writing</a><a href="#impact">Impact</a>
        </div>
        <a className="navButton" href="mailto:c.mba2027@ivey.ca">Say hello <span>↗</span></a>
      </nav>

      <section className="hero">
        <div className="heroGlow glowOne" /><div className="heroGlow glowTwo" />
        <div className="heroCopy reveal">
          <p className="kicker"><span /> Strategy · Product · Storytelling</p>
          <h1>I build, launch<br />&amp; <em>grow things.</em></h1>
          <p className="intro">I’m Chayan — an Ivey MBA candidate who has moved from engineering to growth to product, turning sharp ideas into work people notice and results businesses can measure.</p>
          <div className="heroActions">
            <a className="button light" href="#work">See what I’ve built <span>↓</span></a>
            <a className="textLink" href="/Chayan_Resume.pdf" target="_blank">Résumé ↗</a>
          </div>
        </div>
        <div className="heroStage reveal" aria-label="Career highlights">
          <div className="stageGrid" aria-hidden="true" />
          <div className="orbit orbitOne" /><div className="orbit orbitTwo" />
          <div className="portraitWrap">
            <img src="/chayan-profile.jpg" alt="Chayan D." />
            <span className="portraitLabel">Ivey MBA · 2027</span>
          </div>
          <div className="heroMetric metricPipeline"><strong>200%</strong><span>Pipeline growth</span></div>
          <div className="heroMetric metricLaunch"><strong>100K+</strong><span>Collect downloads</span></div>
          <div className="heroMetric metricRevenue"><strong>CAD 3.9M</strong><span>Revenue scale</span></div>
          <div className="heroFloatTag tagBuild">BUILD</div>
          <div className="heroFloatTag tagGrow">GROW</div>
          <p className="photoNote">Engineer → storyteller<br />→ growth builder</p>
        </div>
      </section>

      <div className="proofStrip" aria-label="Selected outcomes">
        <div className="marquee">
          <span><b>200%</b> qualified pipeline growth</span><i>✦</i>
          <span><b>100K+</b> Collect downloads</span><i>✦</i>
          <span><b>~CAD 3.9M</b> revenue scale</span><i>✦</i>
          <span><b>10+</b> US engagements</span><i>✦</i>
          <span aria-hidden="true"><b>200%</b> qualified pipeline growth</span><i aria-hidden="true">✦</i>
          <span aria-hidden="true"><b>100K+</b> Collect downloads</span><i aria-hidden="true">✦</i>
        </div>
      </div>

      <section className="section story" id="story">
        <div className="sectionIntro reveal">
          <p className="label">The road so far</p>
          <h2>From words to code<br />to <em>commercial growth.</em></h2>
          <p>One continuous journey across engineering, content, GTM, product and strategy — with a new skill added at every turn.</p>
        </div>
        <div className="roadmap reveal" aria-label="Career roadmap from 2013 to 2027">
          <div className="roadScenery" aria-hidden="true">
            <i className="hill hillOne" /><i className="hill hillTwo" /><i className="hill hillThree" />
            <span className="roadSun" /><span className="finishPeak">▲<b>2027</b></span>
            <div className="roadPath"><i /><i /><i /><i /><i /></div>
          </div>
          <div className="compactMilestones">
            {milestones.map((milestone, index) => (
              <article className={`milestone step${index + 1}`} key={milestone.period}>
                <span className="roadNode"><i>{milestone.icon}</i><b>0{index + 1}</b></span>
                <div className="milestoneCard">
                  <div className="milestoneMeta"><span>{milestone.type}</span><time>{milestone.period}</time></div>
                  <h3>{milestone.title}</h3><h4>{milestone.company}</h4><p>{milestone.copy}</p>
                  <div className="roadStats">{milestone.stats.map((stat) => <strong key={stat}>{stat}</strong>)}</div>
                  <div className="roadSkills">{milestone.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </div>
                <span className="roadPin" aria-hidden="true"><i /></span>
              </article>
            ))}
          </div>
          <div className="roadmapSummary">
            <span><b>4+</b> years across functions</span><span><b>200%</b> pipeline growth</span><span><b>100K+</b> current Collect downloads</span>
          </div>
        </div>
      </section>

      <section className="section work" id="work">
        <div className="sectionIntro reveal">
          <p className="label">Selected work</p>
          <h2>Ideas are nice.<br /><em>Shipping is better.</em></h2>
        </div>

        <article className="feature featureProduct reveal">
          <div className="featureCopy">
            <p className="featureTag">01 · Product launch · Jodo</p>
            <h3>Collect</h3>
            <p className="featureLead">A payments product taken from positioning, pricing and product requirements through a September 2025 go-to-market launch.</p>
            <div className="miniProof"><span><b>100K+</b> downloads</span><span><b>~CAD 1.5M+</b> revenue</span></div>
            <a className="button blue" href="https://play.google.com/store/apps/details?id=in.jodo.collect.collect&hl=en_IN" target="_blank" rel="noreferrer">View on Google Play <span>↗</span></a>
          </div>
          <div className="videoShell">
            <iframe src="https://www.youtube.com/embed/fMPwDYD2n1E" title="Collect by Jodo product film" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        </article>

        <article className="feature websiteFeature reveal">
          <div className="websiteCopy">
            <p className="featureTag">02 · SEO &amp; copywriting · GeekyAnts</p>
            <h3>A technical brand,<br />made easier to find.</h3>
            <p>I worked on the SEO and copy that helped GeekyAnts explain complex engineering services with more clarity — connecting expertise to commercial intent.</p>
            <a className="arrowLink" href="https://geekyants.com/" target="_blank" rel="noreferrer">Explore the website <span>↗</span></a>
          </div>
          <a className="websiteVisual" href="https://geekyants.com/" target="_blank" rel="noreferrer" aria-label="Visit the GeekyAnts website">
            <img src="/geekyants-website.jpg" alt="GeekyAnts website preview" />
            <span className="floatBadge badgeSeo">SEO</span>
            <span className="floatBadge badgeCopy">COPY</span>
            <span className="visualArrow">↗</span>
          </a>
        </article>

        <div className="films reveal">
          <div className="filmsTitle"><p className="label">Campaign films</p><h3>Stories I helped write.</h3></div>
          <a className="film" href="https://www.linkedin.com/posts/jodopay_feecollection-school-education-activity-7354082433278857216-n3js" target="_blank" rel="noreferrer">
            <span className="filmMedia"><img src="/jodo-flex-film.jpg" alt="Jodo Flex campaign film preview" /><i className="play">▶</i></span>
            <div className="filmCopy"><small>Jodo Flex</small><h4>Solving the school fee payment chaos</h4><b>Watch film ↗</b></div>
          </a>
          <a className="film" href="https://in.linkedin.com/posts/geekyants-india-pvt-ltd_whats-it-like-to-be-a-geek-geekyants-activity-6954804100194529281-W4_1" target="_blank" rel="noreferrer">
            <span className="filmMedia geekFilm"><img src="/geekyants-website.jpg" alt="GeekyAnts brand film preview" /><i className="play">▶</i><i className="filmWord">GEEK</i></span>
            <div className="filmCopy"><small>GeekyAnts</small><h4>What’s it like to be a Geek?</h4><b>Watch film ↗</b></div>
          </a>
        </div>
      </section>

      <section className="bee" aria-label="HDFC Life Spell Bee achievement">
        <div className="letters" aria-hidden="true"><span>A</span><span>B</span><span>C</span><span>D</span><span>E</span></div>
        <div className="beeCopy reveal">
          <p className="label">A formative win</p><p className="year">2013</p>
          <h2>East Zone Winner.<br /><em>HDFC Life Spell Bee.</em></h2>
          <p>Before writing campaigns and product stories, I was already fascinated by words. Winning the East Zone of India Spells became an early proof that curiosity compounds.</p>
          <a className="arrowLink pale" href="https://www.linkedin.com/in/chayan-d-269b48176/" target="_blank" rel="noreferrer">See the achievement <span>↗</span></a>
        </div>
      </section>

      <section className="section writing" id="writing">
        <div className="sectionIntro compact reveal"><p className="label">Published thinking</p><h2>Writing is how I<br /><em>make sense of change.</em></h2></div>
        <div className="articleGrid">
          {articles.map((article, index) => (
            <a className="article reveal" href={article.href} target="_blank" rel="noreferrer" key={article.title}>
              <span className="articleMedia"><img src={article.image} alt="" /><i>0{index + 1}</i><b>↗</b></span>
              <small>{article.topic}</small><h3>{article.title}</h3><strong>Read article ↗</strong>
            </a>
          ))}
        </div>
      </section>

      <section className="impact" id="impact">
        <div className="impactCopy reveal"><p className="label">Beyond the job</p><h2>Growth should leave<br /><em>something good behind.</em></h2></div>
        <a className="impactCard reveal" href="https://www.instagram.com/sochgroup/" target="_blank" rel="noreferrer">
          <span className="impactIcon" aria-hidden="true">☘</span>
          <span>SOCH · Jaipur</span><strong>10,000+</strong><h3>trees planted</h3><p>Led a student social-impact group organizing environmental and fundraising initiatives.</p><b>See the work on Instagram ↗</b>
        </a>
      </section>

      <section className="closing">
        <p className="label">What’s next?</p><h2>Let’s make something<br /><em>worth talking about.</em></h2>
        <p>Strategy, product or growth — especially when the problem is ambitious and the path is still unclear.</p>
        <a className="button light" href="mailto:c.mba2027@ivey.ca">Start a conversation <span>↗</span></a>
      </section>

      <footer><a className="mark" href="#top">CD</a><p>Chayan D. · Ivey MBA · London, Canada</p><div><a href="mailto:c.mba2027@ivey.ca">Email</a><a href="https://www.linkedin.com/in/chayan-d-269b48176/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div><small>© 2026</small></footer>
    </main>
  );
}
