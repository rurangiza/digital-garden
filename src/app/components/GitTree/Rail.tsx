import type { ReactNode } from "react";

/**
 * Drawing parts for the git tree. Every size is a multiple of --line, the
 * thickness set in globals.css, so the tree grows and shrinks in one piece.
 * There are two lanes: main on the left, and side one --lane-gap further.
 */
const lanes = {
  main: "0rem",
  side: "var(--lane-gap)",
};

type Lane = keyof typeof lanes;

/** One row of the tree: the drawing on the left, the text on the right. */
export const row =
  "grid grid-cols-[4.375rem_minmax(0,1fr)] md:grid-cols-[8rem_minmax(0,1fr)]";

export function Rail({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      {children}
    </div>
  );
}

export function Line({ lane, className }: { lane: Lane; className: string }) {
  return (
    <span
      className={`absolute w-(--line) ${className}`}
      style={{ left: lanes[lane] }}
    />
  );
}

export function Dot({
  lane,
  y = "var(--node)",
  size,
  className,
  isCurrent,
}: {
  lane: Lane;
  /** Where its middle sits. By default, next to the name. */
  y?: string;
  /** In line thicknesses. */
  size: number;
  className: string;
  /** The background lines its dots up with this one. */
  isCurrent?: boolean;
}) {
  const diameter = `var(--line) * ${size}`;

  return (
    <span
      data-current-commit={isCurrent}
      className={`absolute rounded-full ${className}`}
      style={{
        left: `calc(${lanes[lane]} + (var(--line) - ${diameter}) / 2)`,
        top: `calc(${y} - ${diameter} / 2)`,
        width: `calc(${diameter})`,
        height: `calc(${diameter})`,
      }}
    />
  );
}

/** The commit being worked on: the only one that pulses. */
export function CurrentCommit() {
  return (
    <>
      <Dot
        lane="side"
        size={1.6}
        className="bg-accent opacity-0 motion-safe:animate-pulse-ring"
      />
      <Dot lane="side" size={1.6} className="bg-accent" isCurrent />
    </>
  );
}

/** The side lane leaves main, one lane gap further down. */
export function Fork({ className }: { className: string }) {
  return (
    <Curve
      path="M10 60A30 30 0 0 1 40 30A30 30 0 0 0 70 0"
      className={className}
    />
  );
}

/** The side lane joins main again, one lane gap further up. */
export function Merge({ className }: { className: string }) {
  return (
    <Curve
      path="M10 0A30 30 0 0 0 40 30A30 30 0 0 1 70 60"
      className={className}
    />
  );
}

/** Drawn for a line 20 thick, which makes the lanes 60 apart. */
function Curve({ path, className }: { path: string; className: string }) {
  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      strokeWidth="20"
      className={`absolute left-0 h-(--lane-gap) w-auto max-w-none ${className}`}
    >
      <path d={path} />
    </svg>
  );
}
