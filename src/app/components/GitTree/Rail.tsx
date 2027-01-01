import type { CSSProperties, ReactNode } from "react";

/**
 * Drawing parts for the git tree. Every size is a multiple of --line, the
 * thickness set in globals.css, so the tree grows and shrinks in one piece.
 *
 * Lanes count from the left, one --lane-gap apart: main is 0, and each branch
 * beside it takes the next number.
 */
const laneLeft = (lane: number) => `var(--lane-gap) * ${lane}`;

/** The tree. Its text starts to the right of the last lane. */
export function Tree({
  lastLane,
  children,
}: {
  lastLane: number;
  children: ReactNode;
}) {
  return (
    <ol style={{ "--last-lane": lastLane } as CSSProperties}>{children}</ol>
  );
}

/** One row of the tree: the drawing on the left, the text on the right. */
export const row =
  "grid grid-cols-[calc(var(--lane-gap)*var(--last-lane)+var(--line)+1.125rem)_minmax(0,1fr)] md:grid-cols-[calc(var(--lane-gap)*var(--last-lane)+var(--line)+3rem)_minmax(0,1fr)]";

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

export function Line({ lane, className }: { lane: number; className: string }) {
  return (
    <span
      className={`absolute w-(--line) ${className}`}
      style={{ left: `calc(${laneLeft(lane)})` }}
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
  lane: number;
  /** Where its middle sits. By default, next to the name. */
  y?: string;
  /** In line thicknesses. */
  size: number;
  className: string;
  /** The background lines its dots up with the first one of these. */
  isCurrent?: boolean;
}) {
  const diameter = `var(--line) * ${size}`;

  return (
    <span
      data-current-commit={isCurrent}
      className={`absolute rounded-full ${className}`}
      style={{
        left: `calc(${laneLeft(lane)} + (var(--line) - ${diameter}) / 2)`,
        top: `calc(${y} - ${diameter} / 2)`,
        width: `calc(${diameter})`,
        height: `calc(${diameter})`,
      }}
    />
  );
}

/** The latest commit of an open branch: the only kind that pulses. */
export function CurrentCommit({ lane }: { lane: number }) {
  return (
    <>
      <Dot
        lane={lane}
        size={1.6}
        className="bg-accent opacity-0 motion-safe:animate-pulse-ring"
      />
      <Dot lane={lane} size={1.6} className="bg-accent" isCurrent />
    </>
  );
}

/** A lane leaves the one on its left, one lane gap further down. */
export function Fork({ lane, className }: { lane: number; className: string }) {
  return (
    <Curve
      lane={lane}
      path="M10 60A30 30 0 0 1 40 30A30 30 0 0 0 70 0"
      className={className}
    />
  );
}

/** A lane joins the one on its left again, one lane gap further up. */
export function Merge({
  lane,
  className,
}: {
  lane: number;
  className: string;
}) {
  return (
    <Curve
      lane={lane}
      path="M10 0A30 30 0 0 0 40 30A30 30 0 0 1 70 60"
      className={className}
    />
  );
}

/** Drawn for a line 20 thick, which makes the lanes 60 apart. */
function Curve({
  lane,
  path,
  className,
}: {
  lane: number;
  path: string;
  className: string;
}) {
  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      strokeWidth="20"
      className={`absolute h-(--lane-gap) w-auto max-w-none ${className}`}
      style={{ left: `calc(${laneLeft(lane - 1)})` }}
    >
      <path d={path} />
    </svg>
  );
}
