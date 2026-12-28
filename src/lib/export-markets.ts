export const COUNTRIES: Record<
  string,
  { name: string; port: string; intro: string; ports: string }
> = {
  germany: {
    name: "Germany",
    port: "Hamburg",
    intro:
      "Germany is the most demanding granite market in Europe — precise tolerances, full documentation, ISPM-15 packaging, and exacting finish standards. We've been shipping container loads to German importers, kitchen fabricators, and monument manufacturers for years.",
    ports: "Hamburg, Bremerhaven, Wilhelmshaven",
  },
  spain: {
    name: "Spain",
    port: "Valencia",
    intro:
      "Spain combines hospitality, residential developer demand, and a strong wholesale distribution network. We supply slabs, tiles, and cut-to-size to importers from Valencia to Bilbao.",
    ports: "Valencia, Barcelona, Algeciras, Bilbao",
  },
  italy: {
    name: "Italy",
    port: "Genoa",
    intro:
      "Italy is the global benchmark for stone — and that's exactly why precision-cut, premium-finished Indian granite from GraniteBridge competes here on quality, not just price.",
    ports: "Genoa, Livorno, La Spezia, Naples",
  },
  france: {
    name: "France",
    port: "Le Havre",
    intro:
      "We supply French importers and contractors across the Atlantic and Mediterranean coasts, with documentation prepared for French customs and TVA reporting.",
    ports: "Le Havre, Marseille, Fos-sur-Mer",
  },
  netherlands: {
    name: "Netherlands",
    port: "Rotterdam",
    intro:
      "Rotterdam is Europe's largest port and our key Benelux distribution gateway. Containers cleared and onward-shipped across northern Europe within days.",
    ports: "Rotterdam, Amsterdam",
  },
  belgium: {
    name: "Belgium",
    port: "Antwerp",
    intro:
      "Belgium remains one of Europe's strongest monument and memorial markets. We supply finished monument stone, headstones, and bases to Belgian importers and stonemasons.",
    ports: "Antwerp, Zeebrugge",
  },
  cyprus: {
    name: "Cyprus",
    port: "Limassol",
    intro:
      "Cyprus's resort, marina, and luxury villa construction relies on premium imported stone — we ship direct from Indian ports with minimal transit.",
    ports: "Limassol, Larnaca",
  },
  "united-kingdom": {
    name: "United Kingdom",
    port: "Felixstowe",
    intro:
      "Post-Brexit customs paperwork done right, end to end. We export premium kitchen slabs, monument stone, and architectural cladding to UK importers and fabricators.",
    ports: "Felixstowe, Southampton, London Gateway",
  },
  greece: {
    name: "Greece",
    port: "Piraeus",
    intro:
      "Hospitality, marinas, and high-end residential demand across the Aegean. Direct shipping from Indian ports to Piraeus in 18–22 days.",
    ports: "Piraeus, Thessaloniki",
  },
  poland: {
    name: "Poland",
    port: "Gdańsk",
    intro:
      "Rapidly growing residential and infrastructure demand. We supply Polish importers and contractors with consistent, well-documented container loads.",
    ports: "Gdańsk, Gdynia",
  },
  uae: {
    name: "UAE",
    port: "Jebel Ali (Dubai)",
    intro:
      "The United Arab Emirates is a premier hub for luxury construction and mega-projects. We ship high-grade Indian granite directly to Jebel Ali port, supporting commercial fabricators and developers across Dubai, Sharjah, and Abu Dhabi.",
    ports: "Jebel Ali (Dubai), Port Khalid (Sharjah), Khalifa Port (Abu Dhabi)",
  },
};

export interface CountryData {
  name: string;
  port: string;
  intro: string;
  ports: string;
}

export const EXPORT_MARKETS = Object.keys(COUNTRIES);
