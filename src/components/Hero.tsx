const Hero = () => {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-[#0a0a0a] py-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.25),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.2),transparent_45%)]" />
      <div className="mx-auto grid max-w-5xl gap-10 px-4 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <p className="inline-block rounded-full border border-fuchsia-400/40 bg-gradient-to-r from-fuchsia-500/25 to-cyan-400/25 px-3 py-1 text-xs font-medium text-fuchsia-100">
            Frontend Developer
          </p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            打造
            <span className="bg-gradient-to-r from-fuchsia-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
              现代且流畅
            </span>
            的网页体验
          </h1>
          <p className="max-w-xl text-base leading-7 text-white/75 md:text-lg">
            我专注于使用 React 与 TypeScript 构建高质量前端应用，重视性能、可维护性与视觉一致性。
          </p>
        </div>
        <div className="flex items-center justify-center">
          <div className="rounded-full bg-gradient-to-tr from-fuchsia-500/30 to-cyan-400/30 p-1">
            <img
              src="https://placehold.co/360x360/111111/ffffff?text=Avatar"
              alt="Profile avatar"
              className="h-52 w-52 rounded-full border border-white/20 object-cover shadow-[0_0_60px_rgba(34,211,238,0.2)] md:h-72 md:w-72"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
