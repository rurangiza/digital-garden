import { experience } from "@/content/experience";
import { Dot, Fork, Line, Merge, Rail } from "./Rail";

export default function ExperienceTree() {
  return (
    <ol>
      {experience.map((role, i) => {
        const isCurrent = i === 0;
        const isLast = i === experience.length - 1;
        const isMerged = !isCurrent && role.description !== undefined;
        const gap = isLast ? "" : "pb-8";
        // Main starts at the first role, or where that role's branch leaves it.
        const firstRoleEnd = isMerged ? "-bottom-2.5" : "h-2.5";
        const lineEnd = isLast ? firstRoleEnd : "bottom-0";

        return (
          <li key={role.name} className="grid grid-cols-[2rem_minmax(0,1fr)]">
            <Rail className="col-start-1 row-span-2 row-start-1">
              {isCurrent ? (
                <OpenBranch />
              ) : (
                <>
                  {isMerged && <MergedBranch />}
                  <Line
                    lane="main"
                    className={`bg-trunk ${i === 1 ? "top-2.5" : "top-0"} ${lineEnd}`}
                  />
                  <Dot
                    lane="main"
                    y={10}
                    size={11}
                    className="border-ink bg-paper"
                  />
                </>
              )}
            </Rail>
            <div
              className={`col-start-2 row-start-1 ${role.description ? "" : gap}`}
            >
              <div className="flex flex-wrap justify-between gap-x-4">
                <h3 className="font-medium text-ink">{role.name}</h3>
                {role.dates && (
                  <span className="whitespace-nowrap text-mute tabular-nums">
                    {role.dates}
                  </span>
                )}
              </div>
              <p className="text-mute">{role.title}</p>
            </div>
            {isMerged && (
              <Rail className="col-start-1 row-start-2">
                <Dot
                  lane="side"
                  y={18}
                  size={7}
                  className="border-mute bg-mute"
                />
              </Rail>
            )}
            {role.description && (
              <p className={`col-start-2 row-start-2 pt-2 text-pretty ${gap}`}>
                {role.description}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/*
 * Both branches hang over the row's edge, so they always start from the next
 * node: each role begins where the previous one ended.
 */

/** The current role: a branch that is not merged yet. */
function OpenBranch() {
  return (
    <>
      <Line lane="main" className="top-0 -bottom-2.5 bg-line" />
      <Line lane="side" className="top-2.5 bottom-1.5 bg-branch" />
      <Fork className="-bottom-2.5 stroke-branch" />
      <Dot
        lane="side"
        y={10}
        size={11}
        className="border-branch bg-head"
        pulse
      />
    </>
  );
}

/** A past role: the work sits on a branch, and the node on main merges it. */
function MergedBranch() {
  return (
    <>
      <Merge top={10} className="stroke-trunk" />
      <Line lane="side" className="top-[1.625rem] bottom-1.5 bg-trunk" />
      <Fork className="-bottom-2.5 stroke-trunk" />
    </>
  );
}
