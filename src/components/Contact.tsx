import { motion } from "framer-motion";
import type { Lang } from "../data/content";
import type { Profile } from "../data/profile";

type ContactProps = {
  lang: Lang;
  contact: {
    title: string;
    description: string;
  };
  profile: Profile;
};

const Contact = ({ lang, contact, profile }: ContactProps) => {
  return (
    <motion.section
      id="contact"
      className="mx-auto max-w-5xl space-y-4 px-4 py-14"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h2 className="text-2xl font-semibold">{contact.title}</h2>
      <p className="text-white/70">{contact.description}</p>
      <div className="flex flex-wrap gap-4 text-sm">
        <a href={`mailto:${profile.email}`} className="text-cyan-300 hover:text-cyan-200">
          {profile.email}
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="text-cyan-300 hover:text-cyan-200"
        >
          GitHub
        </a>
        <a
          href={profile.social}
          target="_blank"
          rel="noreferrer"
          className="text-cyan-300 hover:text-cyan-200"
        >
          {lang === "zh" ? "社交媒体" : "Social"}
        </a>
      </div>
    </motion.section>
  );
};

export default Contact;
