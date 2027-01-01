"use client";

import { useEffect, useRef, useState } from "react";

/** Dots stay this far away from a word, in pixels. */
const margin = { x: 9, y: 6 };

/**
 * The dotted background. The current commit sits on a dot, every lane of the
 * tree runs along the grid, and dots that would touch a word are left out.
 *
 * That last part needs the position of every line of text, so the dots are
 * drawn in the browser and fade in.
 */
export default function DotGrid() {
  const ref = useRef<SVGSVGElement>(null);
  const [path, setPath] = useState("");

  useEffect(() => {
    const grid = ref.current;
    const page = grid?.closest("main");
    if (!grid || !page) return;

    let isMounted = true;
    const draw = () => {
      if (isMounted) setPath(drawDots(grid, page));
    };

    // A hidden branch has no size, so switching branches redraws the dots too.
    const observer = new ResizeObserver(draw);
    observer.observe(grid);
    page.querySelectorAll("section").forEach((el) => observer.observe(el));
    // Words can move when the font arrives, without anything changing size.
    document.fonts.ready.then(draw);

    return () => {
      isMounted = false;
      observer.disconnect();
    };
  }, []);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      // Two dots per lane gap. An svg has no use for a gap: it is read below.
      className="pointer-events-none absolute inset-0 -z-20 size-full gap-[calc(var(--lane-gap)/2)]"
    >
      <path
        d={path}
        fill="none"
        strokeWidth="3.6"
        strokeLinecap="round"
        className={`stroke-dot transition-opacity duration-500 ${path ? "" : "opacity-0"}`}
      />
    </svg>
  );
}

function drawDots(grid: SVGSVGElement, page: HTMLElement) {
  const box = grid.getBoundingClientRect();
  const step = parseFloat(getComputedStyle(grid).columnGap);
  const words = findText(page).map((r) => ({
    left: r.left - box.left - margin.x,
    right: r.right - box.left + margin.x,
    top: r.top - box.top - margin.y,
    bottom: r.bottom - box.top + margin.y,
  }));

  const commit = [...page.querySelectorAll("[data-current-commit]")]
    .map((el) => el.getBoundingClientRect())
    .find((r) => r.width > 0);
  const startX = commit
    ? (commit.left + commit.width / 2 - box.left) % step
    : 0;
  const startY = commit ? (commit.top + commit.height / 2 - box.top) % step : 0;

  let path = "";
  for (let y = startY; y < box.height; y += step) {
    const line = words.filter((w) => y > w.top && y < w.bottom);
    for (let x = startX; x < box.width; x += step) {
      if (line.some((w) => x > w.left && x < w.right)) continue;
      path += `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
    }
  }
  return path;
}

/** Where every visible line of text sits on the screen. */
function findText(page: HTMLElement) {
  const texts = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const boxes: DOMRect[] = [];
  while (texts.nextNode()) {
    range.selectNodeContents(texts.currentNode);
    boxes.push(...range.getClientRects());
  }
  return boxes.filter((r) => r.width > 0);
}
