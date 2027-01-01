import { branchedFrom, sideProjects } from "@/content/sideProjects";
import { CurrentCommit, Dot, Fork, Line, Rail, row, Tree } from "./Rail";

/** Every project is an open branch: a new one starts from the one before it. */
export default function SideProjectsTree() {
  return (
    <Tree lastLane={sideProjects.length}>
      {sideProjects.map((project, i) => {
        const lane = sideProjects.length - i;

        return (
          <li key={project.name} className={row}>
            <Rail>
              {i > 0 && <NewerBranch lane={lane + 1} />}
              <Line lane={lane} className="top-(--node) -bottom-px bg-accent" />
              <CurrentCommit lane={lane} />
            </Rail>
            <div className="pb-10 md:pb-13">
              <h2 className="text-name text-balance">
                {project.url ? (
                  <a className="link py-2" href={project.url}>
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h2>
              <p className="max-w-[34em] pt-3.5 text-pretty sm:text-balance">
                {project.description}
              </p>
            </div>
          </li>
        );
      })}
      <li className={row}>
        <Rail>
          <Fork lane={1} className="top-0 stroke-accent" />
          <Dot lane={0} y="var(--lane-gap)" size={1} className="bg-ink" />
          <Dot lane={0} y="var(--lane-gap)" size={0.5} className="bg-paper" />
        </Rail>
        {/* The padding puts the middle of the text where the fork ends. */}
        <p className="pt-[calc(var(--lane-gap)-0.5lh)] font-medium text-balance text-mute">
          Branched from{" "}
          <a className="link py-2" href="#main">
            main
          </a>{" "}
          while at {branchedFrom}
        </p>
      </li>
    </Tree>
  );
}

/** The project above passes by, then starts from this one. */
function NewerBranch({ lane }: { lane: number }) {
  return (
    <>
      <Line
        lane={lane}
        className="top-0 bottom-[calc(var(--lane-gap)-1px)] bg-accent"
      />
      <Fork lane={lane} className="bottom-0 stroke-accent" />
    </>
  );
}
