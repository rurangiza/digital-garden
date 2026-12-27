export type SideProject = {
  name: string;
  description: string;
  /** Leave out while the project has no public page. */
  url?: string;
};

/** Newest first. The first project is drawn as the current one. */
export const sideProjects: SideProject[] = [
  {
    name: "Lupin",
    description:
      "A personal agent connected to the apps I use every day. It’s still in progress.",
  },
];

/** The role in `experience` during which the side projects started. */
export const branchedFrom = "DPG Media";
