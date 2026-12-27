import BranchSwitcher from "@/app/components/BranchSwitcher/BranchSwitcher";
import DotGrid from "@/app/components/DotGrid/DotGrid";
import ExperienceTree from "@/app/components/GitTree/ExperienceTree";
import SideProjectsTree from "@/app/components/GitTree/SideProjectsTree";

export default function Home() {
  return (
    <>
      <DotGrid />
      <header>
        <h1 className="text-title">Arsène Rurangiza</h1>
        <p className="mt-3.5 max-w-[36em] text-intro text-pretty text-mute md:mt-5">
          I work as an AI engineer, focused on shipping agents you can trust in
          production. On the side, I like building tools for learning and
          thinking&nbsp;creatively.
        </p>
        <ul className="mt-4.5 flex flex-wrap gap-x-6 font-medium">
          <li>
            <a
              className="link flex min-h-11 items-center"
              href="https://github.com/rurangiza"
            >
              GitHub
            </a>
          </li>
          <li>
            {/* One letter is hard to tap: the pseudo-element widens the target. */}
            <a
              className="link relative flex min-h-11 items-center after:absolute after:-inset-x-4 after:inset-y-0"
              href="https://x.com/arurangi"
              aria-label="X, formerly Twitter"
            >
              X
            </a>
          </li>
          <li>
            <a
              className="link flex min-h-11 items-center"
              href="https://www.linkedin.com/in/rurangiza"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </header>
      <BranchSwitcher
        panels={{
          main: <ExperienceTree />,
          "side-projects": <SideProjectsTree />,
        }}
      />
    </>
  );
}
