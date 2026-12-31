export type SideProject = {
  name: string;
  description: string;
  /** Leave out while the project has no public page. */
  url?: string;
};

/** Newest first. The first project is drawn as the current one. */
export const sideProjects: SideProject[] = [
  {
    name: "Down at 4AM",
    description:
      "A YouTube channel and podcast about the nights when software broke. Each story follows the engineers through a real outage and explains the technology behind it.",
    url: "https://www.youtube.com/@downat4am",
  },
  {
    name: "Lupin",
    description:
      "A personal agent connected to the apps I use every day. It’s still in progress.",
  },
];

/** The role in `experience` during which the side projects started. */
export const branchedFrom = "DPG Media";
