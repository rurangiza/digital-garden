export type Role = {
  name: string;
  title: string;
  dates?: string;
  description?: string;
};

/**
 * Newest first. The first role is drawn as an open branch, and the others as
 * merged ones. A role without a description is a plain commit on main.
 */
export const experience: Role[] = [
  {
    name: "Dataminded",
    title: "AI Engineer",
    dates: "Nov 2026 – now",
  },
  {
    name: "DPG Media",
    title: "AI Platform Engineer",
    dates: "2024 – 2026",
    description:
      "I built the agent loop and tooling service behind the company’s internal AI assistant, then added monitoring and alerts to catch incidents before users noticed.",
  },
  {
    name: "ReqCon",
    title: "AI Engineer",
    dates: "2024",
    description:
      "I helped build the evals that caught drops in answer quality and the queries that searched the knowledge graph.",
  },
  {
    name: "42",
    title: "Software engineering",
  },
  {
    name: "Royal Conservatory of Mons",
    title: "Electroacoustic composition",
  },
];
