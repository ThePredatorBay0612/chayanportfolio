// All facts come from Chayan's master career record. Follow its claim rules
// before editing: never invent metrics, and keep "contributed to" wording.

export type Lens = "all" | "product" | "marketing" | "growth" | "sales" | "strategy";

export const lenses: Record<Lens, { name: string; why: string }> = {
  all: { name: "All roles", why: "Pick a role to see the stories that fit it first. Each choice has its own link you can share." },
  product: { name: "Product & PMM", why: "I shaped positioning and go-to-market for a payments app with 100,000+ downloads, turned merchant feedback into a KYC fix, and started as a software engineer, so I learn technical products fast." },
  marketing: { name: "Marketing", why: "I led an integrated campaign across paid, video and print, wrote 100+ B2B content pieces, and tie the work back to qualified leads and pipeline." },
  growth: { name: "Growth & lifecycle", why: "I built HubSpot workflows, nurture journeys and attribution, and reviewed paid spend against lead quality, CAC and ROAS." },
  sales: { name: "Sales & partnerships", why: "I've made 20 to 30 discovery calls a day, led an enterprise pitch that won Hero MotoCorp, and closed 10 schools in a new market." },
  strategy: { name: "Strategy", why: "I found a market nobody asked me to look at, built the business case the founders approved, and built JODO's break-even model." },
};

export type CaseStudy = {
  title: string;
  meta: string;
  hats: Exclude<Lens, "all">[];
  kpis: [string, string][];
  context: string;
  did: string[];
  result: string;
  funnel?: [string, string, number][];
  lesson?: string;
  link?: [string, string];
};

export const cases: CaseStudy[] = [
  {
    title: "Opening Singapore from one side comment", meta: "JODO · Market entry", hats: ["strategy", "sales", "growth"],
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
    title: "Taking Collect to market", meta: "JODO · Product marketing and GTM", hats: ["product", "marketing", "growth"],
    kpis: [["1,500+", "merchants in six months"], ["100,000+", "app downloads"], ["~CAD 1.5M+", "product revenue"]],
    context: "Collect is JODO's mobile payment collection app for merchants. I shaped its product strategy, positioning and go-to-market.",
    did: [
      "Led a four-person team on one integrated campaign across Meta, Google and YouTube ads, customer testimonials, video creative and print.",
      "Pitched and demoed Collect to merchants in person at launch.",
      "Used copy and creative A/B tests to decide what to scale.",
      "Reviewed lead quality, CAC and ROAS against about INR 500,000 (~CAD 7,500) of monthly ad spend.",
    ],
    result: "1,500+ merchants acquired in six months. The app reached 100,000+ downloads and about CAD 1.5M+ in product revenue. Meta and Google ads contributed to a 15% increase in sales-qualified leads.",
    link: ["https://play.google.com/store/apps/details?id=in.jodo.collect.collect&hl=en_IN", "See Collect on Google Play"],
  },
  {
    title: "Winning Hero MotoCorp", meta: "GeekyAnts · Account-based campaign", hats: ["sales", "strategy", "marketing"],
    kpis: [["Final pitch", "led in Mumbai"]],
    context: "Hero MotoCorp is a leading two-wheeler manufacturer. I ran an account-based campaign to win it as a consulting client.",
    did: ["Researched the industry and the account.", "Ran outbound and discovery calls.", "Built the pitch deck.", "Led two sales colleagues through the final pitch in Mumbai."],
    result: "Hero MotoCorp signed as a consulting client.",
  },
  {
    title: "Removing a five-hour onboarding delay", meta: "JODO · Product", hats: ["product", "strategy"],
    kpis: [["~5 hours", "onboarding delay removed"]],
    context: "Merchant feedback pointed to the manual KYC process, which held up onboarding.",
    did: ["Took the merchant feedback to engineering.", "Redesigned the manual KYC process.", "Gathered requirements for an in-app interface."],
    result: "Removed an approximately five-hour onboarding and processing delay, making it easier for merchants to start using the product.",
  },
  {
    title: "One set of numbers for sales and marketing", meta: "JODO · CRM, automation and analytics", hats: ["growth", "marketing", "product"],
    kpis: [["20+", "HubSpot workflows"], ["5,000-10,000", "contacts in nurture journeys"]],
    context: "JODO moved from LeadSquared to HubSpot. Marketing, sales and business development needed clear ownership of leads and one view of the funnel.",
    did: [
      "Helped run the migration: imports, deduplication, record cleanup, onboarding and sales handoffs.",
      "Built 20+ automation workflows to qualify and route leads.",
      "Built segmented email and push nurture journeys for 5,000 to 10,000 contacts.",
      "Defined KPIs, UTM rules and attribution, set up GA4 and Tag Manager conversions, and built funnel dashboards in HubSpot, Power BI and Excel.",
    ],
    result: "Clearer ownership across marketing, sales and business development, faster follow-up, and sales and marketing aligned on one set of numbers without my having formal authority over either team.",
  },
  {
    title: "One article, 100+ sales-qualified leads", meta: "GeekyAnts · Content and SEO", hats: ["marketing", "growth", "product"],
    kpis: [["100+", "sales-qualified leads"], ["5", "client conversions"]],
    context: "I spotted the integration of ChatGPT with Flutter as an emerging trend for app development buyers.",
    did: ["Co-authored How Flutter and ChatGPT Will Change App Development with Tech Lead Vishal Singh, including a live demo.", "Applied UTM tracking to attribute the leads it produced."],
    result: "100+ sales-qualified leads and five client conversions from one article.",
    link: ["https://geekyants.com/blog/how-flutter-and-chatgpt-will-change-app-development", "Read the article"],
  },
  {
    title: "Growing an existing client into a new engagement", meta: "GeekyAnts · Account expansion", hats: ["sales", "marketing"],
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
    title: "Discovery on every call", meta: "GeekyAnts · US outbound", hats: ["sales", "growth"],
    kpis: [["20-30", "calls a day"]],
    context: "GeekyAnts sold legacy modernization and restaurant tech to US food and beverage and healthcare chains.",
    did: [
      "Built lists from a ~400-contact partner file plus ZoomInfo, Apollo, Crunchbase and LinkedIn Sales Navigator.",
      "Made 20 to 30 cold and warm calls a day. Every call was discovery: current setup, what's broken, who decides.",
      "Qualified leads before handing them to business development.",
    ],
    result: "Booked demo calls with chains including Chick-fil-A and Olive Garden, with a few opportunities each month moving into deal stages.",
    lesson: "Existing food and beverage clients were the best opener. A recognizable client name in the first ten seconds started more conversations.",
  },
];

export const jobs = [
  { when: "From January 2027", title: "Growth Associate Intern", company: "CMA", bullets: [] as string[], note: "Incoming." },
  {
    when: "Feb 2025 – Feb 2026", title: "Product & Marketing Manager",
    company: "JODO, Bangalore. A Tiger Global-backed fintech for school fee payments and merchant payment collection.",
    bullets: [
      "Owned product marketing and go-to-market for Collect, and opened Singapore with eGIRO AutoPay.",
      "Managed the marketing and growth team as direct reports: hired team members and interns, mentored, set objectives and ran performance reviews.",
      "Built JODO's break-even financial model and prepared financial materials for fundraising with the founders.",
      "Supported referral and sales partner channels with schools and coaching institutes, and wrote the demo decks and proposals used in pitches.",
      "Coordinated JODO's presence at the DIDAC India education trade show.",
      "Used ChatGPT and Claude for answer engine optimization, with fact-checking and human review of everything published.",
    ],
    note: "Left to start the Ivey MBA.",
  },
  {
    when: "Aug 2022 – Nov 2024", title: "Growth & Marketing Specialist",
    company: "GeekyAnts, Bangalore. A technology consulting and services company.",
    bullets: [
      "Joined in technical content writing and grew into growth marketing.",
      "Ran B2B campaigns across LinkedIn, Meta and Google that contributed to a 200% increase in qualified pipeline and 15% lower CAC across broader programs.",
      "Wrote copy and co-developed key service pages with designers, contributing to a 10% increase in website-generated sales.",
      "Wrote proposals, RFP responses, pitch decks, creative briefs, BRDs and process documentation.",
      "Reviewed live calls handled by AntEngage, the company's AI calling agent, and advised engineers on lead routing.",
    ],
  },
  {
    when: "Sep 2021 – Jul 2022", title: "Software Engineer", company: "L&T Infotech (now LTIMindtree)",
    bullets: [
      "Supported server operations and information systems across 80 locations for India's Ministry of Corporate Affairs, using Adobe Experience Manager and the command line.",
      "Built front-end and back-end projects in SQL and Python.",
    ],
    note: "This is why I can learn a technical product quickly and explain it without a sales engineer.",
  },
];

export const posts: [string, string, string][] = [
  ["How Flutter and ChatGPT Will Change App Development", "Co-authored. 100+ SQLs and five client conversions.", "https://geekyants.com/blog/how-flutter-and-chatgpt-will-change-app-development"],
  ["Is Building a ChatGPT-Powered Application Smart or All Hype?", "How ChatGPT works, the business pros and cons, and real uses.", "https://geekyants.com/blog/is-building-a-chatgpt-powered-application-smart-or-all-hype"],
  ["How to Build ChatGPT-Powered Mobile Apps", "Written alongside GeekyAnts engineers, on ChatGPT and React Native.", "https://geekyants.com/blog/how-to-build-chatgpt-powered-mobile-apps"],
  ["The Use of AI for Development and Debugging of React Native Apps", "The challenges of AI-generated code and GitHub Copilot.", "https://medium.com/geekyants-blog/the-use-of-ai-for-development-and-debugging-of-react-native-apps-ec0199db7513"],
  ["More on the GeekyAnts blog", "100+ pieces in total.", "https://geekyants.com/blog"],
];

export const skills: [string, string, Lens[]][] = [
  ["Strategy and GTM", "Market entry analysis, go-to-market, product positioning, business cases, partnerships, customer and competitive research, KPI design, process improvement", ["strategy", "product"]],
  ["Sales and BD", "Full-cycle B2B sales, outbound prospecting, discovery calls, demos, proposals and RFPs, negotiation, account-based marketing, account expansion, partner channels", ["sales"]],
  ["CRM and automation", "HubSpot (workflows, pipelines, email, nurture, lead routing), Zoho CRM, LeadSquared, CleverTap, Salesforce (familiar)", ["growth", "sales"]],
  ["Analytics", "GA4, Google Tag Manager, UTM tracking and attribution, AppsFlyer, Power BI, Excel, Google Sheets, A/B testing, funnel analysis", ["growth", "marketing", "product"]],
  ["Paid media", "Meta, Google, YouTube, LinkedIn and Reddit Ads, CAC and ROAS analysis, creative briefs", ["marketing", "growth"]],
  ["Prospecting", "ZoomInfo, Apollo, Crunchbase, LinkedIn Sales Navigator", ["sales"]],
  ["Content and SEO", "SEO, answer engine optimization, copywriting, localization, WordPress, basic HTML and CSS", ["marketing"]],
  ["Design", "PowerPoint, Canva, Figma, Adobe Photoshop and Illustrator", ["marketing", "product"]],
  ["Technical", "SQL, Python, Adobe Experience Manager, command line", ["product"]],
  ["Finance", "Break-even modelling, DCF valuation, fundraising materials", ["strategy"]],
  ["AI", "ChatGPT, Claude, Gemini, Perplexity, Notion AI, always with fact-checking and human review", ["marketing", "product", "growth"]],
  ["Collaboration", "Jira, Confluence, Notion, Slack, Microsoft Office", []],
];

export const email = "c.mba2027@ivey.ca";
export const linkedin = "https://www.linkedin.com/in/chayan-d-269b48176/";
