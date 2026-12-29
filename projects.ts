export type Project = {
  title: string;
  what: string;
  why: string;
  result: string;
  link: string | null;
  noLinkReason: string | null;
};

// YOUR TURN start projects-data
// Chapter 3.4. Move your project write-ups here from content/site.md, field by field.
export const projects: Project[] = [
  {
    title: "PersonAI",
    what: "I built PersonAI alone: a mobile app that turns a messy list of thoughts into a planned day, with the iOS and Android app, the web app and the AI backend behind them.",
    why: "An AI planner is only useful if people trust it, and the fastest way to lose that trust was showing the same suggestion twice. So every suggestion passes three layers of duplicate checks before a user sees it.",
    result: "PersonAI is live on the App Store and Google Play with 2,500+ users and a 98% crash-free session rate.",
    link: "https://landing.getpersonaiapp.com/",
    noLinkReason: null,
  },
  {
    title: "Jobber to PostgreSQL ETL",
    what: "I built an hourly sync from Jobber into PostgreSQL that produces a commission ledger checked to the cent against Jobber.",
    why: "Golden Home Access paid payroll and sales commissions from a hand-copied spreadsheet that sat on about $3.5M of invoiced revenue, and nobody could prove a figure was right.",
    result: "The cent-level check found that \"paid\" was understated by $292K, because the payments total from the API left out customer deposits.",
    link: null,
    noLinkReason: "No link because the ledger and dashboards hold the client's private payroll and revenue data.",
  },
];
// YOUR TURN end projects-data
