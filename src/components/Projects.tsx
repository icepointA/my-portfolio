import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Lang } from "../data/content";
import { projects } from "../data/projects";

type ProjectsProps = {
  lang: Lang;
  projectsText: {
    title: string;
    filterAll: string;
    filterLabel: string;
    visit: string;
    empty: string;
  };
};

const Projects = ({ lang, projectsText }: ProjectsProps) => {
  const [selectedStack, setSelectedStack] = useState("all");

  const stackOptions = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((project) => {
      project.stack.forEach((tech) => set.add(tech));
    });
    return [projectsText.filterAll, ...Array.from(set)];
  }, [projectsText.filterAll]);

  const filteredProjects = useMemo(() => {
    if (selectedStack === "all") {
      return projects;
    }
    return projects.filter((project) => project.stack.includes(selectedStack));
  }, [selectedStack]);

  return (
    <motion.section
      id="projects"
      className="mx-auto max-w-5xl space-y-8 px-4 py-14"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h2 className="text-2xl font-semibold md:text-3xl">{projectsText.title}</h2>
      <div className="space-y-3">
        <p className="text-sm text-white/70">{projectsText.filterLabel}</p>
        <div className="flex flex-wrap gap-2">
          {stackOptions.map((stackOption) => {
            const value = stackOption === projectsText.filterAll ? "all" : stackOption;
            const active = selectedStack === value;
            return (
              <button
                key={stackOption}
                type="button"
                onClick={() => setSelectedStack(value)}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  active
                    ? "border-cyan-300/70 bg-cyan-500/20 text-cyan-100"
                    : "border-white/20 text-white/70 hover:border-white/40 hover:text-white"
                }`}
              >
                {stackOption}
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.name}
            className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 transition hover:-translate-y-1 hover:border-cyan-300/40"
          >
            <img
              src={project.screenshot}
              alt={project.name}
              className="aspect-video w-full object-cover"
              loading="lazy"
            />
            <div className="space-y-4 p-5">
              <h3 className="text-xl font-semibold">{project.name}</h3>
              <p className="text-sm leading-6 text-white/70">{project.description[lang]}</p>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={`${project.name}-${tech}`}
                    className="rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-100"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-cyan-300 hover:text-cyan-200"
              >
                {projectsText.visit}
              </a>
            </div>
          </article>
        ))}
      </div>
      {filteredProjects.length === 0 ? (
        <p className="text-sm text-white/60">{projectsText.empty}</p>
      ) : null}
    </motion.section>
  );
};

export default Projects;
