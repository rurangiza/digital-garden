import BranchSwitcher from "@/app/components/BranchSwitcher/BranchSwitcher";
import ExperienceTree from "@/app/components/GitTree/ExperienceTree";
import SideProjectsTree from "@/app/components/GitTree/SideProjectsTree";

export default function Home() {
  return (
    <>
      <header className="flex flex-col gap-4">
        <h1 className="text-2xl font-semibold tracking-[-0.04em] text-ink">
          Arsène Rurangiza
        </h1>
        <p className="text-base text-pretty">
          I work as an AI engineer, focused on shipping agents you can trust in
          production. On the side, I like building tools for learning and
          thinking creatively.
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-ink">
          <li>
            <a className="link py-3" href="https://github.com/rurangiza">
              GitHub
            </a>
          </li>
          <li>
            <a className="link py-3" href="https://www.linkedin.com/in/rurangiza">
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
