import { skills } from "../data/skills";

const About = () => {
  return (
    <section id="about" className="mx-auto max-w-5xl space-y-6 px-4 py-14">
      <h2 className="text-2xl font-semibold">About Me</h2>
      <p className="text-white/70">
        I focus on crafting maintainable and user-friendly interfaces, and I enjoy shipping
        lightweight and performant web apps.
      </p>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="rounded-md border border-white/20 px-3 py-1 text-sm">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default About;
