import type { Lang } from "../data/content";

type HeaderProps = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  brand: string;
  nav: {
    about: string;
    projects: string;
    contact: string;
  };
};

const Header = ({ lang, setLang, brand, nav }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/60 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="#hero" className="font-semibold tracking-wide">
          {brand}
        </a>
        <div className="flex items-center gap-4 text-sm text-white/80">
          <a href="#about" className="hover:text-white">
            {nav.about}
          </a>
          <a href="#projects" className="hover:text-white">
            {nav.projects}
          </a>
          <a href="#contact" className="hover:text-white">
            {nav.contact}
          </a>
          <button
            type="button"
            className="rounded border border-white/20 px-2 py-1 text-xs text-white/90 hover:border-cyan-300/60 hover:text-cyan-200"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
          >
            {lang === "zh" ? "EN" : "中文"}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
