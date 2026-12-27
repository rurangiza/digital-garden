import { branchedFrom, sideProjects } from "@/content/sideProjects";
import { Dot, Fork, Line, Rail } from "./Rail";

export default function SideProjectsTree() {
  return (
    <ol>
      {sideProjects.map((project, i) => (
        <li key={project.name} className="grid grid-cols-[2rem_minmax(0,1fr)]">
          <Rail>
            <Line lane="main" className="inset-y-0 bg-line" />
            <Line
              lane="side"
              className={`bottom-0 bg-branch ${i === 0 ? "top-2.5" : "top-0"}`}
            />
            <Dot
              lane="side"
              y={10}
              size={11}
              className={`border-branch ${i === 0 ? "bg-head" : "bg-paper"}`}
              pulse={i === 0}
            />
          </Rail>
          <div className={i === sideProjects.length - 1 ? "pb-2" : "pb-8"}>
            <h3 className="font-medium text-ink">
              {project.url ? (
                <a className="link" href={project.url}>
                  {project.name}
                </a>
              ) : (
                project.name
              )}
            </h3>
            <p className="mt-1 text-pretty">{project.description}</p>
          </div>
        </li>
      ))}
      <li className="grid grid-cols-[2rem_minmax(0,1fr)]">
        <Rail>
          <Line lane="main" className="top-0 h-[2.125rem] bg-line" />
          <Line lane="side" className="top-0 h-[1.125rem] bg-branch" />
          <Fork top={18} className="stroke-branch" />
          <Dot lane="main" y={34} size={9} className="border-mute bg-paper" />
        </Rail>
        <p className="pt-6 text-mute">
          Branched from{" "}
          <a className="link py-3" href="#main">
            main
          </a>{" "}
          while at {branchedFrom}
        </p>
      </li>
    </ol>
  );
}
