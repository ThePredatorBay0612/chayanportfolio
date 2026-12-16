// The broadcast tour on the home page globe. Coordinates are real (longitude, latitude).
// countryK / cityK are zoom levels: 1 is the whole planet.

export type Stop = {
  id: string;
  city: string;
  country: string;
  lon: number;
  lat: number;
  countryK: number;
  cityK: number;
  venue: string;
  role: string;
  years: string;
  logo?: string;
  /** A photo of the venue, the "stadium" shot. */
  photo?: string;
  /** Logo needs a light chip behind it. */
  chip?: boolean;
  href?: string;
};

const india = { country: "India", countryK: 2.3, cityK: 9 };

export const tour: Stop[] = [
  { id: "jecrc", city: "Jaipur", lon: 75.79, lat: 26.91, ...india, venue: "JECRC Foundation", role: "B.Tech, Information Technology. Emcee, volunteer lead, founder of a daily paper", years: "2017 – 2021", logo: "/atlas/logos/jecrc.png", chip: true },
  { id: "geekyants", city: "Bangalore", lon: 77.59, lat: 12.97, ...india, venue: "GeekyAnts", role: "Content writer to growth marketing and new business", years: "2022 – 2024", logo: "/atlas/logos/geekyants-on-dark.png", href: "/work/content-engine" },
  { id: "hero", city: "Mumbai", lon: 72.88, lat: 19.08, ...india, venue: "Hero MotoCorp pitch", role: "Led the final pitch. Hero signed as a client", years: "2023", logo: "/atlas/logos/hero.png", chip: true, href: "/work/enterprise-wins" },
  { id: "jodo", city: "Bangalore", lon: 77.59, lat: 12.97, ...india, venue: "JODO", role: "Product & Marketing Manager. 1,500+ merchants on Collect", years: "2025 – 2026", logo: "/atlas/logos/jodo.svg", chip: true, href: "/work/collect" },
  { id: "singapore", city: "Singapore", country: "Singapore", lon: 103.82, lat: 1.35, countryK: 7, cityK: 22, venue: "JODO goes to Singapore", role: "Opened a new country. 10 schools closed", years: "2025", logo: "/atlas/logos/jodo.svg", chip: true, href: "/work/singapore" },
  { id: "didac", city: "New Delhi", lon: 77.21, lat: 28.61, ...india, venue: "DIDAC India 2025", role: "Ran JODO's booth at India's big education show", years: "Nov 2025", logo: "/atlas/logos/jodo.svg", chip: true, photo: "/atlas/didac.jpg", href: "/work/jodo-voice" },
  { id: "ivey", city: "London, Ontario", country: "Canada", lon: -81.25, lat: 42.98, countryK: 1.9, cityK: 10, venue: "Ivey Business School", role: "MBA candidate. Class of 2027", years: "2026 – 2027", logo: "/atlas/logos/ivey.svg", chip: true, photo: "/atlas/ivey-building.jpg" },
  { id: "socialrep", city: "London, Ontario", country: "Canada", lon: -81.25, lat: 42.98, countryK: 1.9, cityK: 10, venue: "Social Rep", role: "Product co-founder. Live in six cities", years: "2026", logo: "/atlas/logos/socialrep-dark.png", href: "/work/social-rep" },
  { id: "dublin", city: "Dublin", country: "Ireland", lon: -6.26, lat: 53.35, countryK: 6, cityK: 14, venue: "Social Rep, Dublin", role: "One of six cities on the app, from London, Ontario to Dublin", years: "2026", logo: "/atlas/logos/socialrep-dark.png", href: "/work/social-rep" },
  { id: "cma", city: "Toronto", country: "Canada", lon: -79.38, lat: 43.65, countryK: 1.9, cityK: 10, venue: "Canadian Marketing Association", role: "Next stop: Growth Associate Intern", years: "From Jan 2027", logo: "/atlas/logos/cma.png" },
];
