import { sideProjects } from "@/content/sideProjects";
import { CurrentCommit, Dot, Fork, Line, Rail, row, Tree } from "./Rail";

/**
 * Every project is an open branch with its own lane. Below the projects, each
 * lane goes back to main, at the job I had when the project started.
 *
 * The newest project takes the lane closest to main. It started last, so its
 * lane ends first, and the lanes never cross.
 */
const branches = sideProjects.map((project, i) => ({
  ...project,
  lane: i + 1,
}));

export default function SideProjectsTree() {
  return (
    <Tree lastLane={branches.length}>
      {branches.map(({ name, description, url, lane }) => (
        <li key={name} className={row}>
          <Rail>
            {branches
              .filter((newer) => newer.lane < lane)
              .map((newer) => (
                <PassingLine key={newer.name} lane={newer.lane} />
              ))}
            <Line lane={lane} className="top-(--node) -bottom-px bg-accent" />
            <CurrentCommit lane={lane} />
          </Rail>
          <div className="pb-10 md:pb-13">
            <h2 className="text-name text-balance">
              {url ? (
                <a className="link py-2" href={url}>
                  {name}
                </a>
              ) : (
                name
              )}
            </h2>
            <p className="max-w-[34em] pt-3.5 text-pretty sm:text-balance">
              {description}
            </p>
          </div>
        </li>
      ))}
      {branches.map(({ name, startedAt, lane }, i) => (
        <li key={name} className={row}>
          <Rail>
            {branches
              .filter((older) => older.lane > lane)
              .map((older) => (
                <PassingLine key={older.name} lane={older.lane} />
              ))}
            <Fork lane={lane} className="top-0 stroke-accent" />
            {/* Main runs from the newest start to the oldest one. */}
            {i > 0 && <Line lane={0} className="top-0 h-(--lane-gap) bg-ink" />}
            {i < branches.length - 1 && (
              <Line lane={0} className="top-(--lane-gap) -bottom-px bg-ink" />
            )}
            <Dot lane={0} y="var(--lane-gap)" size={1} className="bg-ink" />
            <Dot lane={0} y="var(--lane-gap)" size={0.5} className="bg-paper" />
          </Rail>
          {/* The padding puts the middle of the text where the fork ends. */}
          <p className="pt-[calc(var(--lane-gap)-0.5lh)] font-medium text-balance text-mute">
            <span className="sr-only">{name}: </span>
            Started while at {startedAt}
          </p>
        </li>
      ))}
    </Tree>
  );
}

function PassingLine({ lane }: { lane: number }) {
  return <Line lane={lane} className="top-0 -bottom-px bg-accent" />;
}
