export type SideProject = {
  name: string;
  description: string;
  /** The role in `experience` during which the project started. */
  startedAt: string;
  /** Leave out while the project has no public page. */
  url?: string;
};

/** Newest first. Each one is drawn as an open branch, on its own line. */
export const sideProjects: SideProject[] = [
  {
    name: "Down at 4AM",
    description:
      "A YouTube channel and podcast about the nights when software broke. Each story follows the engineers through a real outage and explains the technology behind it.",
    startedAt: "Dataminded",
    url: "https://www.youtube.com/@downat4am",
  },
  {
    name: "Lupin",
    description:
      "A personal agent connected to the apps I use every day. It’s still in\u00a0progress.",
    startedAt: "DPG Media",
  },
];
