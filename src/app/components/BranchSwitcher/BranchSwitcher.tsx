"use client";

import { type ReactNode, useSyncExternalStore } from "react";
import { fira_code } from "styles/fonts";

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
    <div className="flex flex-col gap-3.5">
      <nav
        aria-label="Branches"
        className="-mt-2.5 -ml-0.5 flex items-center gap-1"
      >
        <BranchIcon />
        {branches.map(({ name, label }) => (
          <a
            key={name}
            href={`#${name}`}
            title={label}
            aria-current={name === current ? "true" : undefined}
            className={`${fira_code.className} group flex min-h-11 items-center text-[0.8125rem] leading-4`}
          >
            <span
              className={`rounded-md px-2 py-1 ${
                name === current
                  ? "bg-mark text-ink"
                  : "text-mute group-hover:text-ink"
              }`}
            >
              {name}
            </span>
          </a>
        ))}
      </nav>
      {branches.map(({ name, label }) => (
        <section key={name} aria-label={label} hidden={name !== current}>
          {panels[name]}
        </section>
      ))}
    </div>
  );
}

function BranchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      strokeWidth="1.6"
      className="mr-2.5 size-4 flex-none stroke-mute"
    >
      <circle cx="5" cy="4" r="2.2" />
      <circle cx="5" cy="16" r="2.2" />
      <circle cx="15" cy="6" r="2.2" />
      <path d="M5 6.2v7.6M15 8.2c0 4-10 2-10 5.6" />
    </svg>
  );
}
