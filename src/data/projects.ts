export type Project = {
  name: string;
  screenshot: string;
  description: string;
  stack: string[];
  link: string;
};

// Project data is centralized for easy extension and maintenance.
export const projects: Project[] = [
  {
    name: "Portfolio Website",
    screenshot: "https://placehold.co/600x360/111111/ffffff?text=Project+Shot",
    description: "A modern personal website with smooth scrolling sections.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/yourname/portfolio"
  },
  {
    name: "Task Dashboard",
    screenshot: "https://placehold.co/600x360/111111/ffffff?text=Task+Dashboard",
    description: "A lightweight dashboard for task planning and progress tracking.",
    stack: ["React", "Vite", "Framer Motion"],
    link: "https://github.com/yourname/task-dashboard"
  }
];
