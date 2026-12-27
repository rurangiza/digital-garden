"use client";

import { type ReactNode, useSyncExternalStore } from "react";

const branches = [
  { name: "main", label: "Experience" },
  { name: "side-projects", label: "Side projects" },
] as const;

type Branch = (typeof branches)[number]["name"];

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function readBranch(): Branch {
  return window.location.hash === "#side-projects" ? "side-projects" : "main";
}

/**
 * The URL hash holds the current branch, so each one can be linked to and the
 * back button works. No element uses these hashes as an id: the browser would
 * scroll to it on every switch.
 */
export default function BranchSwitcher({
  panels,
}: {
  panels: Record<Branch, ReactNode>;
}) {
  const current = useSyncExternalStore(subscribe, readBranch, () => "main");

  return (
    <>
      <nav
        aria-label="Branches"
        className="mt-11 mb-7 flex flex-wrap gap-x-[0.7em] text-big md:mt-16 md:mb-10"
      >
        {branches.map(({ name, label }) => (
          <a
            key={name}
            href={`#${name}`}
            title={label}
            aria-current={name === current ? "true" : undefined}
            className="flex min-h-12 items-center text-soft hover:text-ink aria-[current]:text-ink"
          >
            {name}
          </a>
        ))}
      </nav>
      {branches.map(({ name, label }) => (
        <section key={name} aria-label={label} hidden={name !== current}>
          {panels[name]}
        </section>
      ))}
    </>
  );
}
