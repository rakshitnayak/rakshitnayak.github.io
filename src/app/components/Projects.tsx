import { LuArrowUpRight, LuGithub, LuRoute, LuWallet, LuCode } from "react-icons/lu";
import type { Project } from "@/lib/projects";

export default function Projects({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;

  return (
    <section aria-labelledby="projects-title" className="px-4 md:px-8">
      <h2 id="projects-title" className="mb-5 text-2xl font-bold tracking-tight">
        What I’m vibe coding<span className="text-[#6e57e0]">.</span>
      </h2>
      <div className="grid gap-6 border-y border-[#e8e8e8] py-6 sm:grid-cols-2 sm:gap-10">
        {projects.map(project => (
          <article key={project.repo}>
            <div className="flex items-center gap-3">
              <span aria-hidden className="rounded-xl bg-[#f4f1ff] p-2.5 text-xl text-[#634bcd]">
                {project.name === "Bucks" ? <LuWallet /> : project.name === "BLRGo" ? <LuRoute /> : <LuCode />}
              </span>
              <h3 className="text-lg font-bold">
                <a href={project.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-[#634bcd]">
                  {project.name} <LuArrowUpRight aria-hidden className="text-base" />
                </a>
              </h3>
              <a href={project.repo} aria-label={project.name + " on GitHub"}
                target="_blank" rel="noopener noreferrer"
                className="ml-auto flex items-center gap-1.5 py-2 text-sm text-[#555] hover:text-[#634bcd]">
                <LuGithub aria-hidden /> Code
              </a>
            </div>
            <p className="mt-3 text-[15px] leading-6 text-[#555]">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
