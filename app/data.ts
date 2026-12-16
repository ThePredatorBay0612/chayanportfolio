// Every fact here was supplied or confirmed by Chayan (master career record plus
// later confirmations), or comes from the named company's own website.
// Claim rules: never invent metrics, keep "contributed to" wording, no em dashes.

export type Territory = "product" | "marketing" | "growth" | "sales" | "strategy";
export type Lens = "all" | Territory;

export const territories: Record<Lens, { name: string; why: string }> = {
  all: { name: "Everywhere", why: "Pick a territory and the expeditions that fit it move to the front. Every choice has its own link, so you can send exactly the right one." },
  product: { name: "Product", why: "Product co-founder of Social Rep, shaped Collect's positioning and go-to-market, and turned merchant feedback into a KYC fix. I started as a software engineer, so I learn technical products fast." },
  marketing: { name: "Marketing", why: "Wrote JODO's website and blog, worked on its ad films, led an integrated campaign across paid, video and print, and wrote 100+ B2B pieces that still bring in leads." },
  growth: { name: "Growth", why: "1,500+ merchants in six months with a four-person team. 20+ HubSpot workflows, nurture journeys for thousands of contacts, and paid spend reviewed against CAC and ROAS." },
  sales: { name: "Sales", why: "20 to 30 discovery calls a day, an enterprise pitch that helped win Hero MotoCorp, US chains that signed, and 10 schools closed in a brand-new market." },
  strategy: { name: "Strategy", why: "Spotted a market nobody asked me to look at, built the business case the founders approved, and built JODO's break-even model." },
};

// Map pins. Coordinates are real (longitude, latitude).
export const places = {
  jaipur: { name: "Jaipur", lon: 75.79, lat: 26.91 },
  delhi: { name: "New Delhi", lon: 77.21, lat: 28.61 },
  mumbai: { name: "Mumbai", lon: 72.88, lat: 19.08 },
  bangalore: { name: "Bangalore", lon: 77.59, lat: 12.97 },
  singapore: { name: "Singapore", lon: 103.82, lat: 1.35 },
  london: { name: "London, Ontario", lon: -81.25, lat: 42.98 },
  dublin: { name: "Dublin", lon: -6.26, lat: 53.35 },
  usa: { name: "US chains", lon: -88, lat: 35 },
} as const;
export type Place = keyof typeof places;

export type Expedition = {
  slug: string;
  name: string;
  title: string;
  meta: string;
  year: string;
  where: Place[];
  hats: Territory[];
  featured?: boolean;
  kpis: [string, string][];
  context: string;
  did: string[];
  result: string;
  lesson?: string;
  funnel?: [string, string, number][];
  quote?: { text: string; who: string; href?: string };
  video?: { src: string; poster: string; caption: string };
  youtube?: { id: string; title: string; thumb: string }[];
  images?: { src: string; alt: string; caption: string }[];
  logos?: { src: string; alt: string }[];
  links?: [string, string][];
  /** Card poster: a photo, or a colour field with the headline number. */
  cover?: string;
  brand?: string;
  /** A redrawn diagram shown beside the story. */
  diagram?: "funnel";
  tone: string;
};

export const expeditions: Expedition[] = [
  {
    slug: "social-rep", name: "Social Rep", featured: true, cover: "/atlas/socialrep-poster.jpg", brand: "/atlas/logos/socialrep-light.png", tone: "#3a1240",
    title: "Out of the group chat, into a good night",
    meta: "Ivey New Venture Project · Co-founder, product", year: "2026",
    where: ["london", "dublin", "bangalore"], hats: ["product", "strategy", "marketing"],
    kpis: [["6", "cities on the app, from London, Ontario to Dublin"], ["1 link", "to get a whole group onto one plan"]],
    context: "Nights out start in the group chat, and too many die there. Finding out what's on is hard. Getting a group to agree is harder. A teammate had seen it up close: house parties that grew from about 20 friends to nearly 300 guests.",
    did: [
      "Co-founded Social Rep with four Ivey classmates as our New Venture Project, and lead product.",
      "Social Rep lets you discover the bars, pubs and restaurants worth going to, create an event for free, and share one link with your friends.",
      "Piloted it in India at a Cuba Libre event, then listed our first gigs in London, Ontario.",
    ],
    result: "Social Rep is live, with London, Toronto, Kochi, Bengaluru, Dublin and Cork on the app.",
    video: { src: "/atlas/socialrep.mp4", poster: "/atlas/socialrep-poster.jpg", caption: "Our launch clip. Plans shouldn't take 47 messages." },
    links: [["https://social-rep.com", "Try Social Rep"]],
  },
  {
    slug: "singapore", name: "Singapore", featured: true, brand: "/atlas/logos/jodo.svg", tone: "#d7261e",
    title: "Opening a new country from one side comment",
    meta: "JODO · Market entry", year: "2025",
    where: ["bangalore", "singapore"], hats: ["strategy", "sales", "growth"],
    kpis: [["10", "schools closed"], ["50%", "of qualified pipeline converted"]],
    context: "A client school in Bangalore mentioned that its parent school in Singapore still ran fee collection on Excel. Nobody had asked me to look at new markets.",
    did: [
      "Got an introduction to the Singapore school's finance head and ran a discovery call. No pitch, just the problem.",
      "Spent about a month on schools, competitors and partners, and found that Singapore's eGIRO works much like India's UPI, so the product could plug in without a rebuild.",
      "Built the business case and presented it to the founders, who approved the launch.",
      "Directed the data team to build a 50 to 100 school prospect list, called almost all of them, met decision-makers in person and negotiated the deals.",
    ],
    result: "Closed 10 schools for eGIRO AutoPay at about SGD 5,000 each plus recurring transaction fees, in a market where JODO had no presence before.",
    funnel: [["prospected", "50-100", 100], ["qualified", "~20", 30], ["discovery calls", "~15", 22], ["closed", "10", 15]],
    lesson: "Opportunities often show up first as complaints. Discovery before pitching turns them into revenue.",
  },
  {
    slug: "collect", name: "Collect", featured: true, brand: "/atlas/logos/collect.svg", tone: "#2f55d4",
    title: "Taking a payments app to 1,500+ merchants",
    meta: "JODO · Product marketing and go-to-market", year: "2025",
    where: ["bangalore"], hats: ["product", "marketing", "growth"],
    kpis: [["1,500+", "merchants in six months"], ["100,000+", "app downloads"], ["~CAD 1.5M+", "product revenue"]],
    context: "Collect is JODO's mobile payment collection app for merchants. I shaped its product strategy, positioning and go-to-market.",
    did: [
      "Led a four-person team on one integrated campaign across Meta, Google and YouTube ads, customer testimonials, video creative and print.",
      "Pitched and demoed Collect to merchants in person at launch.",
      "Used copy and creative A/B tests to decide what to scale.",
      "Reviewed lead quality, CAC and ROAS against about INR 500,000 (~CAD 7,500) of monthly ad spend.",
    ],
    result: "1,500+ merchants acquired in six months. The app reached 100,000+ downloads and about CAD 1.5M+ in product revenue. Meta and Google ads contributed to a 15% increase in sales-qualified leads.",
    logos: [{ src: "/atlas/logos/collect.svg", alt: "Collect app icon" }],
    links: [["https://play.google.com/store/apps/details?id=in.jodo.collect.collect&hl=en_IN", "See Collect on Google Play"]],
  },
  {
    slug: "jodo-voice", name: "JODO's voice", featured: true, cover: "/atlas/yt-flex-emi.jpg", brand: "/atlas/logos/jodo.svg", tone: "#f5b301",
    title: "The website, the blog, the films and the booth",
    meta: "JODO · Brand, content and campaigns", year: "2025",
    where: ["bangalore", "delhi"], hats: ["marketing", "product"],
    kpis: [["jodo.in", "website copy, written by me"], ["DIDAC 2025", "booth messaging at India's big education show"]],
    context: "JODO sells fee collection to schools, colleges and coaching institutes, and payment plans to parents. That's a lot of audiences for one small marketing team.",
    did: [
      "Wrote the copy for jodo.in.",
      "Ghostwrote JODO's Insight blog and customer case studies, published under the founders' and team's names.",
      "Worked on JODO's video ads and explainers, including casting the lead for an ad shoot.",
      "Ran JODO's presence at DIDAC India 2025 in New Delhi: booth messaging, collateral and customer conversations.",
    ],
    result: "One voice across the website, blog, films and the show floor. The actor I cast for one shoot thanked me publicly for the experience.",
    quote: { text: "From the energy on set to the creativity in every frame, it was truly exciting to see how much passion goes into building a brand that's making a real impact.", who: "Akshat Mathur, lead in the JODO ad", href: "https://lnkd.in/p/g9ctFCjr" },
    youtube: [
      { id: "f12BOI2uPzs", title: "Why Jodo Flex is better than no-cost EMIs", thumb: "/atlas/yt-flex-emi.jpg" },
      { id: "eZLn4KuiHEI", title: "Heard about Flex? (Telugu)", thumb: "/atlas/yt-flex-telugu.jpg" },
    ],
    images: [{ src: "/atlas/didac.jpg", alt: "The JODO team at DIDAC India 2025 in New Delhi", caption: "Team JODO at DIDAC India 2025, New Delhi." }],
    links: [["https://www.jodo.in/", "Read jodo.in"], ["https://www.jodo.in/blog/", "The JODO blog"], ["https://lnkd.in/p/gnu8ZjUS", "Watch the ad on LinkedIn"]],
  },
  {
    slug: "enterprise-wins", name: "Enterprise wins", tone: "#0f6e6e",
    title: "Getting big brands to say yes",
    meta: "GeekyAnts · Account-based marketing and outbound", year: "2023",
    where: ["bangalore", "mumbai", "usa"], hats: ["sales", "marketing", "strategy"],
    kpis: [["3", "household names signed"], ["20-30", "discovery calls a day"]],
    context: "GeekyAnts sold software consulting, legacy modernization and restaurant tech to enterprises in India and to US food and beverage and healthcare chains.",
    did: [
      "Hero MotoCorp: researched the industry and the account, ran outbound and discovery calls, built the pitch deck and led two sales colleagues through the final pitch in Mumbai.",
      "US chains: built lists from a ~400-contact partner file plus ZoomInfo, Apollo, Crunchbase and LinkedIn Sales Navigator.",
      "Made 20 to 30 cold and warm calls a day. Every call was discovery: current setup, what's broken, who decides.",
      "Qualified leads before handing them to business development.",
    ],
    result: "Hero MotoCorp signed as a consulting client. Olive Garden and Chipotle signed with GeekyAnts after my outbound, and I booked demos with chains including Chick-fil-A.",
    lesson: "A recognizable client name in the first ten seconds starts more conversations than any pitch.",
    logos: [
      { src: "/atlas/logos/hero.png", alt: "Hero MotoCorp" },
      { src: "/atlas/logos/olivegarden.png", alt: "Olive Garden" },
      { src: "/atlas/logos/chipotle.png", alt: "Chipotle" },
    ],
  },
  {
    slug: "content-engine", name: "Content engine", cover: "/atlas/thumbs/flutter-chatgpt.jpg", brand: "/atlas/logos/geekyants-on-dark.png", tone: "#c8102e",
    title: "One article, 100+ sales-qualified leads",
    meta: "GeekyAnts · Content, SEO and thought leadership", year: "2023",
    where: ["bangalore"], hats: ["marketing", "growth", "product"],
    kpis: [["100+", "SQLs from one article"], ["5", "clients from that article"], ["100+", "pieces written"]],
    context: "Software consulting is hard to explain and harder to sell. I translated it into content buyers actually searched for.",
    did: [
      "Wrote 100+ blogs and content assets and 10+ case studies with subject matter experts.",
      "Spotted ChatGPT and Flutter as an emerging trend and co-authored How Flutter and ChatGPT Will Change App Development with Tech Lead Vishal Singh, including a live demo.",
      "Applied UTM tracking to attribute the leads content produced.",
      "Curated two designed industry guides with designers: a 10-page hospitality whitepaper and the 32-page Future of Healthcare guide.",
    ],
    result: "The Flutter article alone produced 100+ sales-qualified leads and five client conversions. Several pieces, including 5 Design System Myths, reached the top of organic search.",
    images: [
      { src: "/atlas/cover-hospitality.jpg", alt: "Cover of the hospitality whitepaper", caption: "Futuristic Tech Strategies for Expanding Your Multi-Brand Hospitality Business. 10 pages." },
      { src: "/atlas/cover-healthcare.jpg", alt: "Cover of the Future of Healthcare guide", caption: "Future of Healthcare. 32 pages." },
    ],
    links: [
      ["https://geekyants.com/blog/how-flutter-and-chatgpt-will-change-app-development", "Read the Flutter article"],
      ["https://geekyants.com/en-ca/blog/5-design-system-mythsmisconceptions-answered", "Read 5 Design System Myths"],
    ],
  },
  {
    slug: "one-funnel", name: "One funnel", diagram: "funnel", brand: "/atlas/logos/jodo.svg", tone: "#ff7a3d",
    title: "One set of numbers for sales and marketing",
    meta: "JODO · CRM, automation and analytics", year: "2025",
    where: ["bangalore"], hats: ["growth", "marketing", "product"],
    kpis: [["20+", "HubSpot workflows"], ["5,000-10,000", "contacts in nurture journeys"]],
    context: "JODO moved from LeadSquared to HubSpot. Marketing, sales and business development needed clear ownership of leads and one view of the funnel.",
    did: [
      "Helped run the migration: imports, deduplication, record cleanup, onboarding and sales handoffs.",
      "Built 20+ automation workflows to qualify and route leads.",
      "Built segmented email and push nurture journeys for 5,000 to 10,000 contacts.",
      "Defined KPIs, UTM rules and attribution, set up GA4 and Tag Manager conversions, and built funnel dashboards in HubSpot, Power BI and Excel.",
    ],
    result: "Clearer ownership across marketing, sales and business development, faster follow-up, and one set of numbers, without my having formal authority over either team.",
  },
  {
    slug: "endlink", name: "Endlink", brand: "/atlas/logos/geekyants-on-dark.png", tone: "#1b8a6b",
    title: "Growing a software client into a marketing client",
    meta: "GeekyAnts · Account expansion", year: "2024",
    where: ["bangalore", "usa"], hats: ["sales", "marketing"],
    kpis: [["5", "person team led"]],
    context: "Endlink, a US healthcare technology client, already worked with GeekyAnts on software.",
    did: [
      "Joined discovery calls, spotted the opportunity and scoped a new engagement with solution architects and engineers.",
      "Led a five-person team across sales, design and content.",
      "Delivered a website, social presence and lead generation through LinkedIn and Reddit ads.",
    ],
    result: "Turned an existing software client into a new digital marketing engagement that brought in new business.",
  },
  {
    slug: "kyc", name: "KYC fix", brand: "/atlas/logos/jodo.svg", tone: "#6b4de6",
    title: "Removing a five-hour onboarding delay",
    meta: "JODO · Product", year: "2025",
    where: ["bangalore"], hats: ["product", "strategy"],
    kpis: [["~5 hours", "onboarding delay removed"]],
    context: "Merchant feedback pointed to the manual KYC process, which held up onboarding.",
    did: ["Took the merchant feedback to engineering.", "Redesigned the manual KYC process.", "Gathered requirements for an in-app interface."],
    result: "Removed an approximately five-hour onboarding and processing delay, making it easier for merchants to start using the product.",
  },
];

export const faq = [
  { q: "How does a software engineer end up in marketing?", a: "I learned to write code. It just never made the sound I was after: coins. In college I emceed cultural shows and coordinated volunteers, which had me writing scripts, then blogs. I started a daily called Edifier, took paid gigs as a web content specialist at VSSS and a sports contributor at The Voz Social, and after a year of writing code at L&T Infotech I joined GeekyAnts as a technical content writer. The rest is on the map." },
  { q: "What are you weirdly good at?", a: "Getting a room fired up. I've emceed for crowds of 100 to 500 people and never once been booed. I bring the same energy to teams and launches." },
  { q: "What would your old manager say about you?", a: "Probably this: \"He's a go-getter. Someone who'll get the job done.\"" },
  { q: "Which Manchester United player are you?", a: "Bruno Fernandes. I'll carry the team if needed." },
  { q: "Where are you headed next?", a: "Growth Associate Intern at CMA from January 2027. After that, roles where I own growth, go-to-market or product outcomes, especially in fintech and B2B software." },
];

export const tweets = [
  { text: "This aged well 😝", when: "May 2022 · pinned", context: "Replying to a Liverpool \"Imagine being us\" banner. 64 likes and counting." },
  { text: "My football moment of the year 🥹", when: "March 2024", context: "The day United knocked Liverpool out of the FA Cup." },
  { text: "Legend.", when: "May 2024", context: "To David de Gea, on FA Cup final day." },
];

export type Note = { title: string; blurb: string; href: string; thumb: string; kind: "Blog" | "Case study" | "Video" | "Guide"; where: string };

// Field notes. JODO posts were ghostwritten and carry other bylines on jodo.in.
export const notes: Note[] = [
  { kind: "Blog", where: "GeekyAnts", title: "How Flutter and ChatGPT Will Change App Development", blurb: "Co-authored. 100+ SQLs and five client conversions.", href: "https://geekyants.com/blog/how-flutter-and-chatgpt-will-change-app-development", thumb: "/atlas/thumbs/flutter-chatgpt.jpg" },
  { kind: "Blog", where: "GeekyAnts", title: "5 Design System Myths and Misconceptions, Answered", blurb: "Reached the top of organic search.", href: "https://geekyants.com/en-ca/blog/5-design-system-mythsmisconceptions-answered", thumb: "/atlas/thumbs/design-system-myths.jpg" },
  { kind: "Video", where: "JODO", title: "Why Jodo Flex is better than no-cost EMIs", blurb: "A product explainer I worked on.", href: "https://www.youtube.com/watch?v=f12BOI2uPzs", thumb: "/atlas/yt-flex-emi.jpg" },
  { kind: "Case study", where: "GeekyAnts", title: "AWS to Azure migration for an AI hiring platform", blurb: "50% lower monthly infrastructure cost for the client.", href: "https://geekyants.com/case-studies/aws-to-azure-migration-ai-hiring-platform", thumb: "/atlas/thumbs/aws-azure.jpg" },
  { kind: "Blog", where: "JODO", title: "The hidden crisis in Indian education", blurb: "How fee collection delays cripple institutions.", href: "https://www.jodo.in/blog/insight/the-hidden-crisis-in-india-education/", thumb: "/atlas/thumbs/jodo-hidden-crisis.jpg" },
  { kind: "Guide", where: "GeekyAnts", title: "Future of Healthcare", blurb: "A 32-page industry guide, curated with designers.", href: "/work/content-engine", thumb: "/atlas/cover-healthcare.jpg" },
  { kind: "Case study", where: "GeekyAnts", title: "Upgrading a public sector bank's mobile app", blurb: "Voice banking, a dynamic CMS and more stable UPI.", href: "https://geekyants.com/case-studies/ai-powered-mobile-app-upgrade-for-indian-public-sector-bank", thumb: "/atlas/thumbs/bank-app.jpg" },
  { kind: "Video", where: "JODO", title: "Heard about Flex? (Telugu)", blurb: "Localized for a regional audience.", href: "https://www.youtube.com/watch?v=eZLn4KuiHEI", thumb: "/atlas/yt-flex-telugu.jpg" },
  { kind: "Blog", where: "JODO", title: "Why skilling institutes are winning the student race", blurb: "Are degree colleges losing relevance?", href: "https://www.jodo.in/blog/insight/skilling-institutes-are-winning-the-student-race/", thumb: "/atlas/thumbs/jodo-skilling.jpg" },
  { kind: "Blog", where: "GeekyAnts", title: "Is Building a ChatGPT-Powered Application Smart or All Hype?", blurb: "The business case, honestly.", href: "https://geekyants.com/blog/is-building-a-chatgpt-powered-application-smart-or-all-hype", thumb: "/atlas/thumbs/chatgpt-hype.jpg" },
  { kind: "Blog", where: "JODO", title: "The revenue leak in every institute: ancillary fees", blurb: "Where schools quietly lose money.", href: "https://www.jodo.in/blog/insight/the-revenue-leak-in-every-institute/", thumb: "/atlas/thumbs/jodo-revenue-leak.jpg" },
  { kind: "Guide", where: "GeekyAnts", title: "Tech strategies for multi-brand hospitality", blurb: "A 10-page whitepaper, curated with designers.", href: "/work/content-engine", thumb: "/atlas/cover-hospitality.jpg" },
  { kind: "Blog", where: "JODO", title: "Solving college fee collection with Flex", blurb: "Product marketing for a payment plan.", href: "https://www.jodo.in/blog/insight/solving-college-fee-collection-with-flex/", thumb: "/atlas/thumbs/jodo-flex-college.jpg" },
  { kind: "Blog", where: "JODO", title: "Meet JODO at DIDAC India 2025", blurb: "The show-floor invite.", href: "https://www.jodo.in/blog/insight/meet-jodo-at-didac/", thumb: "/atlas/thumbs/jodo-didac.jpg" },
  { kind: "Blog", where: "GeekyAnts on Medium", title: "The Use of AI for Development and Debugging of React Native Apps", blurb: "What AI-generated code gets wrong.", href: "https://medium.com/geekyants-blog/the-use-of-ai-for-development-and-debugging-of-react-native-apps-ec0199db7513", thumb: "/atlas/thumbs/medium-rn-ai.jpg" },
];

// Career timeline, shown as logo cards.
export const clubs: { when: string; org: string; logo?: string; dark?: boolean; role: string; about: string; line: string }[] = [
  { when: "2017 – 2021", org: "JECRC Foundation", logo: "/atlas/logos/jecrc.png", role: "B.Tech, Information Technology", about: "Jaipur", line: "Emcee, volunteer coordinator, founder of a daily called Edifier, paid writing gigs." },
  { when: "2021 – 2022", org: "L&T Infotech", logo: "/atlas/logos/lnt.png", role: "Software Engineer", about: "Now LTM, an L&T Group company", line: "Supported systems across 80 locations for India's Ministry of Corporate Affairs." },
  { when: "2022 – 2024", org: "GeekyAnts", logo: "/atlas/logos/geekyants-on-dark.png", dark: true, role: "Content writer to growth and new business", about: "1,000+ products shipped. Clutch Champion 2025", line: "Campaigns that contributed to a 200% increase in qualified pipeline and 15% lower CAC." },
  { when: "2025 – 2026", org: "JODO", logo: "/atlas/logos/jodo.svg", role: "Product & Marketing Manager", about: "Used by 3,000+ institutes. Backed by Tiger Global", line: "Collect's go-to-market, a new country, and a marketing and growth team to manage." },
  { when: "2026 – 2027", org: "Ivey Business School", logo: "/atlas/logos/ivey.svg", role: "MBA candidate", about: "#1 MBA program in Canada, FT Global MBA 2026", line: "3.7 GPA, two scholarships, and a startup: Social Rep." },
  { when: "From Jan 2027", org: "Canadian Marketing Association", logo: "/atlas/logos/cma.png", role: "Growth Associate Intern", about: "Toronto", line: "Next stop." },
];

// Logo wall.
export const logoWall: { src: string; alt: string; group: "Worked and studied" | "Clients I helped win" | "JODO is backed by"; dark?: boolean }[] = [
  { src: "/atlas/logos/jodo.svg", alt: "JODO", group: "Worked and studied" },
  { src: "/atlas/logos/geekyants-on-dark.png", alt: "GeekyAnts", group: "Worked and studied", dark: true },
  { src: "/atlas/logos/ivey.svg", alt: "Ivey Business School", group: "Worked and studied" },
  { src: "/atlas/logos/cma.png", alt: "Canadian Marketing Association", group: "Worked and studied", dark: true },
  { src: "/atlas/logos/socialrep-light.png", alt: "Social Rep", group: "Worked and studied" },
  { src: "/atlas/logos/jecrc.png", alt: "JECRC Foundation", group: "Worked and studied" },
  { src: "/atlas/logos/lnt.png", alt: "L&T Group", group: "Worked and studied" },
  { src: "/atlas/logos/hero.png", alt: "Hero MotoCorp", group: "Clients I helped win" },
  { src: "/atlas/logos/olivegarden.png", alt: "Olive Garden", group: "Clients I helped win" },
  { src: "/atlas/logos/chipotle.png", alt: "Chipotle", group: "Clients I helped win" },
  { src: "/atlas/logos/tigerglobal.png", alt: "Tiger Global", group: "JODO is backed by" },
  { src: "/atlas/logos/elevation.png", alt: "Elevation Capital", group: "JODO is backed by" },
  { src: "/atlas/logos/z47.svg", alt: "Z47", group: "JODO is backed by" },
];

export const skills: [string, string, Lens[]][] = [
  ["Strategy and GTM", "Market entry, go-to-market, positioning, business cases, partnerships, customer research, KPI design", ["strategy", "product"]],
  ["Sales and BD", "Full-cycle B2B sales, outbound, discovery, demos, proposals and RFPs, negotiation, ABM, account expansion", ["sales"]],
  ["CRM and automation", "HubSpot, Zoho CRM, LeadSquared, CleverTap, Salesforce (familiar)", ["growth", "sales"]],
  ["Analytics", "GA4, Tag Manager, UTMs and attribution, AppsFlyer, Power BI, Excel, A/B testing, funnel analysis", ["growth", "marketing", "product"]],
  ["Paid media", "Meta, Google, YouTube, LinkedIn and Reddit Ads, CAC and ROAS, creative briefs", ["marketing", "growth"]],
  ["Content and SEO", "SEO, answer engine optimization, copywriting, localization, WordPress", ["marketing"]],
  ["Design", "Figma, Canva, Photoshop, Illustrator, PowerPoint", ["marketing", "product"]],
  ["Technical", "SQL, Python, Adobe Experience Manager, command line", ["product"]],
  ["Finance", "Break-even modelling, DCF valuation, fundraising materials", ["strategy"]],
];

export const email = "c.mba2027@ivey.ca";
export const linkedin = "https://www.linkedin.com/in/chayan-d-269b48176/";
export const twitter = "https://x.com/cdivisht";
