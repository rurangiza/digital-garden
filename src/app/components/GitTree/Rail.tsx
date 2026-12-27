import type { ReactNode } from "react";

/**
 * Drawing parts for the git tree. The rail is 32px wide with two lanes:
 * main (centred on 5.5px) and side (centred on 21.5px).
 *
 * Sizes are given in pixels at the default font size and drawn in rem, so the
 * tree stays lined up with the text when a visitor enlarges it.
 */
const lanes = {
  main: { line: "left-[0.3125rem]", center: 5.5 },
  side: { line: "left-[1.3125rem]", center: 21.5 },
};

const rem = (px: number) => `${px / 16}rem`;

type Lane = keyof typeof lanes;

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
  return <span className={`absolute w-px ${lanes[lane].line} ${className}`} />;
}

export function Dot({
  lane,
  y,
  size,
  className,
  pulse = false,
}: {
  lane: Lane;
  y: number;
  size: number;
  className: string;
  /** Marks the current commit. */
  pulse?: boolean;
}) {
  return (
    <span
      className={`absolute rounded-full border-[1.5px] ${className}`}
      style={{
        left: rem(lanes[lane].center - size / 2),
        top: rem(y - (size - 1) / 2),
        width: rem(size),
        height: rem(size),
      }}
    >
      {pulse && (
        <span className="absolute inset-0 -z-10 rounded-full bg-pulse motion-safe:animate-pulse-ring" />
      )}
    </span>
  );
}

type CurveProps = {
  className: string;
  top?: number;
};

/** The side lane leaves main, 16px further down. */
export function Fork(props: CurveProps) {
  return <Curve path="M21.5 0C21.5 8 5.5 8 5.5 16" {...props} />;
}

/** The side lane joins main again, 16px further up. */
export function Merge(props: CurveProps) {
  return <Curve path="M5.5 0C5.5 8 21.5 8 21.5 16" {...props} />;
}

function Curve({ path, className, top }: CurveProps & { path: string }) {
  return (
    <svg
      viewBox="0 0 32 16"
      fill="none"
      className={`absolute left-0 h-4 w-8 max-w-none ${className}`}
      style={top === undefined ? undefined : { top: rem(top) }}
    >
      <path d={path} />
    </svg>
  );
}
