const Contact = () => {
  return (
    <section id="contact" className="mx-auto max-w-5xl space-y-4 px-4 py-14">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="text-white/70">Feel free to reach out for collaboration and opportunities.</p>
      <div className="flex flex-wrap gap-4 text-sm">
        <a href="mailto:you@example.com" className="text-cyan-300 hover:text-cyan-200">
          you@example.com
        </a>
        <a href="https://github.com/yourname" className="text-cyan-300 hover:text-cyan-200">
          GitHub
        </a>
        <a href="https://x.com/yourname" className="text-cyan-300 hover:text-cyan-200">
          Social
        </a>
      </div>
    </section>
  );
};

export default Contact;
