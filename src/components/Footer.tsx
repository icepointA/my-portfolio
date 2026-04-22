import type { Lang } from "../data/content";
import type { Profile } from "../data/profile";

type FooterProps = {
  lang: Lang;
  footer: {
    rights: string;
  };
  profile: Profile;
};

const Footer = ({ lang, footer, profile }: FooterProps) => {
  return (
    <footer className="border-t border-white/10 py-6 text-center text-sm text-white/50">
      <p>
        © {new Date().getFullYear()} {profile.name}. {footer.rights}
      </p>
      <p className="mt-1 text-xs text-white/40">
        {lang === "zh" ? "感谢你的访问，期待与你合作。" : "Thanks for visiting. Let's build something great."}
      </p>
    </footer>
  );
};

export default Footer;
