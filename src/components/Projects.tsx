import { projects } from "../data/projects";

const Projects = () => {
  return (
    <section id="projects" className="mx-auto max-w-5xl space-y-8 px-4 py-14">
      <h2 className="text-2xl font-semibold md:text-3xl">Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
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
              <p className="text-sm leading-6 text-white/70">{project.description}</p>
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
              <a href={project.link} className="text-sm text-cyan-300 hover:text-cyan-200">
                Visit project
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
