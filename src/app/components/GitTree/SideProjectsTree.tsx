import { branchedFrom, sideProjects } from "@/content/sideProjects";
import { CurrentCommit, Dot, Fork, Line, Rail, row } from "./Rail";

export default function SideProjectsTree() {
  return (
    <ol>
      {sideProjects.map((project, i) => (
        <li key={project.name} className={row}>
          <Rail>
            <Line
              lane="side"
              className={`-bottom-px bg-accent ${i === 0 ? "top-(--node)" : "top-0"}`}
            />
            {i === 0 ? (
              <CurrentCommit />
            ) : (
              <Dot lane="side" size={0.5} className="bg-paper" />
            )}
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
      ))}
      <li className={row}>
        <Rail>
          <Fork className="top-0 stroke-accent" />
          <Dot lane="main" y="var(--lane-gap)" size={1} className="bg-ink" />
          <Dot
            lane="main"
            y="var(--lane-gap)"
            size={0.5}
            className="bg-paper"
          />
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
    </ol>
  );
}
