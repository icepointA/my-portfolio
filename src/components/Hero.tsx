import { motion } from "framer-motion";
import type { Lang } from "../data/content";
import type { Profile } from "../data/profile";

type HeroProps = {
  lang: Lang;
  hero: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    description: string;
    downloadResume: string;
  };
  profile: Profile;
};

const Hero = ({ lang, hero, profile }: HeroProps) => {
  return (
    <motion.section
      id="hero"
      className="relative isolate overflow-hidden bg-[#0a0a0a] py-20"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.25),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.2),transparent_45%)]" />
      <div className="mx-auto grid max-w-5xl gap-10 px-4 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <p className="inline-block rounded-full border border-fuchsia-400/40 bg-gradient-to-r from-fuchsia-500/25 to-cyan-400/25 px-3 py-1 text-xs font-medium text-fuchsia-100">
            {hero.badge}
          </p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            {hero.titlePrefix}
            <span className="bg-gradient-to-r from-fuchsia-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
              {hero.titleHighlight}
            </span>
            {hero.titleSuffix}
          </h1>
          <p className="max-w-xl text-base leading-7 text-white/75 md:text-lg">
            {hero.description}
          </p>
          <div className="pt-2">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center rounded-md border border-cyan-300/40 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20"
            >
              {hero.downloadResume}
            </a>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="rounded-full bg-gradient-to-tr from-fuchsia-500/30 to-cyan-400/30 p-1">
            <img
              src={profile.avatar}
              alt={lang === "zh" ? "个人头像" : "Profile avatar"}
              className="h-52 w-52 rounded-full border border-white/20 object-cover shadow-[0_0_60px_rgba(34,211,238,0.2)] md:h-72 md:w-72"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
