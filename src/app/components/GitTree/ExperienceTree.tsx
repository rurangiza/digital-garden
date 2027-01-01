import { experience } from "@/content/experience";
import { CurrentCommit, Dot, Fork, Line, Merge, Rail, row, Tree } from "./Rail";

export default function ExperienceTree() {
  return (
    <Tree lastLane={1}>
      {experience.map((role, i) => {
        const isCurrent = i === 0;
        const isLast = i === experience.length - 1;
        const isMerged = !isCurrent && role.description !== undefined;
        const gap = isLast ? "" : "pb-10 md:pb-13";

        return (
          <li key={role.name} className={row}>
            <Rail className="col-start-1 row-span-2 row-start-1">
              {isCurrent ? (
                <OpenBranch />
              ) : (
                <>
                  {isMerged && <MergedBranch />}
                  <MainLine
                    isNewest={i === 1}
                    isOldest={isLast}
                    isMerged={isMerged}
                  />
                  <Dot lane={0} size={0.5} className="bg-paper" />
                </>
              )}
            </Rail>
            <div
              className={`col-start-2 row-start-1 ${role.description ? "" : gap}`}
            >
              <div className="flex-wrap items-baseline justify-between gap-x-6 sm:flex">
                <h2 className="text-name text-balance">{role.name}</h2>
                {role.dates && (
                  <span className="font-medium whitespace-nowrap text-mute tabular-nums">
                    {role.dates}
                  </span>
                )}
              </div>
              <p className="font-medium text-mute">{role.title}</p>
            </div>
            {isMerged && (
              <Rail className="col-start-1 row-start-2">
                {/* Next to the first line of the description. */}
                <Dot
                  lane={1}
                  y="calc(0.875rem + 0.5lh)"
                  size={0.35}
                  className="bg-paper"
                />
              </Rail>
            )}
            {role.description && (
              <p
                className={`col-start-2 row-start-2 max-w-[34em] pt-3.5 text-pretty sm:text-balance ${gap}`}
              >
                {role.description}
              </p>
            )}
          </li>
        );
      })}
    </Tree>
  );
}

/** Main starts at the first role, or where that role's branch leaves it. */
function MainLine({
  isNewest,
  isOldest,
  isMerged,
}: {
  isNewest: boolean;
  isOldest: boolean;
  isMerged: boolean;
}) {
  const top = isNewest
    ? "top-[calc(var(--node)-var(--line)/2)] rounded-t-full"
    : "top-0";
  const firstRoleEnd = isMerged
    ? "bottom-[calc(var(--node)*-1-var(--line)/2)]"
    : "bottom-[calc(100%-var(--node)-var(--line)/2)]";
  const bottom = isOldest ? `${firstRoleEnd} rounded-b-full` : "bottom-0";

  return <Line lane={0} className={`bg-ink ${top} ${bottom}`} />;
}

/*
 * Both branches hang over the row's edge, so they always start from the next
 * node: each role begins where the previous one ended. The straight part runs
 * 1px under each curve, which hides the seam.
 */

/** The current role: a branch that is not merged yet. */
function OpenBranch() {
  return (
    <>
      <Line
        lane={1}
        className="top-(--node) bottom-[calc(var(--lane-gap)-var(--node)-1px)] bg-accent"
      />
      <Fork lane={1} className="-bottom-(--node) stroke-accent" />
      <CurrentCommit lane={1} />
    </>
  );
}

/** A past role: the work sits on a branch, and the node on main merges it. */
function MergedBranch() {
  return (
    <>
      <Merge lane={1} className="top-(--node) stroke-ink" />
      <Line
        lane={1}
        className="top-[calc(var(--node)+var(--lane-gap)-1px)] bottom-[calc(var(--lane-gap)-var(--node)-1px)] bg-ink"
      />
      <Fork lane={1} className="-bottom-(--node) stroke-ink" />
    </>
  );
}
