export type Lang = "zh" | "en";

export const content = {
  zh: {
    nav: {
      about: "关于",
      projects: "项目",
      contact: "联系"
    },
    hero: {
      badge: "前端开发工程师",
      titlePrefix: "打造",
      titleHighlight: "现代且流畅",
      titleSuffix: "的网页体验",
      description:
        "我专注于使用 React 与 TypeScript 构建高质量前端应用，重视性能、可维护性与视觉一致性。",
      downloadResume: "下载简历"
    },
    about: {
      title: "关于我",
      description:
        "我专注于打造易维护、体验友好的前端产品，擅长将设计语言转化为高质量可交付页面。"
    },
    projects: {
      title: "项目展示",
      filterAll: "全部",
      filterLabel: "按技术筛选",
      visit: "查看项目",
      empty: "暂无匹配项目，试试其他技术标签。"
    },
    contact: {
      title: "联系我",
      description: "欢迎交流合作、外包项目或全职机会。"
    },
    footer: {
      rights: "保留所有权利。"
    }
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      contact: "Contact"
    },
    hero: {
      badge: "Frontend Developer",
      titlePrefix: "Build",
      titleHighlight: "Modern and Smooth",
      titleSuffix: "Web Experiences",
      description:
        "I focus on building reliable frontend products with React and TypeScript, with a strong emphasis on performance and maintainability.",
      downloadResume: "Download Resume"
    },
    about: {
      title: "About Me",
      description:
        "I build maintainable, user-centric interfaces and turn design systems into polished, production-ready frontend experiences."
    },
    projects: {
      title: "Projects",
      filterAll: "All",
      filterLabel: "Filter by stack",
      visit: "Visit project",
      empty: "No project matches this filter yet."
    },
    contact: {
      title: "Contact",
      description: "Open to freelance collaborations and full-time opportunities."
    },
    footer: {
      rights: "All rights reserved."
    }
  }
} as const;
