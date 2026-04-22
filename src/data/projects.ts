export type Project = {
  name: string;
  screenshot: string;
  description: {
    zh: string;
    en: string;
  };
  stack: string[];
  link: string;
};

// Project data is centralized for easy extension and maintenance.
export const projects: Project[] = [
  {
    name: "Portfolio Website",
    screenshot: "https://placehold.co/600x360/111111/ffffff?text=Project+Shot",
    description: {
      zh: "一个简洁现代的个人网站，支持响应式布局、分区滚动和可维护内容管理。",
      en: "A modern portfolio with responsive sections, smooth navigation, and maintainable content structure."
    },
    stack: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/chenxingyu-dev/portfolio"
  },
  {
    name: "Task Dashboard",
    screenshot: "https://placehold.co/600x360/111111/ffffff?text=Task+Dashboard",
    description: {
      zh: "轻量化任务管理面板，支持任务分类、状态追踪与进度可视化。",
      en: "A lightweight dashboard for task planning, status tracking, and progress visibility."
    },
    stack: ["React", "Vite", "Framer Motion"],
    link: "https://github.com/chenxingyu-dev/task-dashboard"
  }
];
