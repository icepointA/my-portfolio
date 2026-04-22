import { skills } from "../data/skills";
import { motion } from "framer-motion";
import type { Lang } from "../data/content";

type AboutProps = {
  lang: Lang;
  about: {
    title: string;
    description: string;
  };
};

const About = ({ lang, about }: AboutProps) => {
  return (
    <motion.section
      id="about"
      className="mx-auto max-w-5xl space-y-6 px-4 py-14"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h2 className="text-2xl font-semibold">{about.title}</h2>
      <p className="text-white/70">
        {about.description}
      </p>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="rounded-md border border-white/20 px-3 py-1 text-sm">
            {skill}
          </li>
        ))}
      </ul>
      <p className="text-xs text-white/50">
        {lang === "zh" ? "技能会持续更新，聚焦实战交付。" : "Skills are continuously updated for real-world delivery."}
      </p>
    </motion.section>
  );
};

export default About;
