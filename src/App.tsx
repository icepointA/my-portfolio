import { useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import { content, type Lang } from "./data/content";
import { profile } from "./data/profile";

const App = () => {
  const [lang, setLang] = useState<Lang>("zh");
  const t = content[lang];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header lang={lang} setLang={setLang} nav={t.nav} brand={profile.name} />
      <main>
        <Hero lang={lang} hero={t.hero} profile={profile} />
        <About lang={lang} about={t.about} />
        <Projects lang={lang} projectsText={t.projects} />
        <Contact lang={lang} contact={t.contact} profile={profile} />
      </main>
      <Footer lang={lang} footer={t.footer} profile={profile} />
    </div>
  );
};

export default App;
