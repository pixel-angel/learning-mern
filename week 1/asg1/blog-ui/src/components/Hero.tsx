
function Hero() {
  return (
    <section id="home" className="pt-10 pb-12">

      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-semibold tracking-widest uppercase">
          Independent digital magazine
        </p>

        <p className="text-xs text-stone-500">
          Est. 2026 · Vol. 01
        </p>
      </div>

      <h1 className="font-heading whitespace-nowrap text-[clamp(2rem,14.5vw,13.5rem)] leading-[0.9] font-extrabold tracking-[-0.085em]">
        THE MARGIN<span className="text-terracotta">.</span>
      </h1>

      <div className="border-t border-line mt-8 pt-5 flex flex-col md:flex-row justify-between gap-4">

        <p className="font-editorial italic text-xl md:text-2xl max-w-xl">
          Stories, perspectives and little things worth paying attention to.
        </p>

        <p className="text-xs uppercase tracking-widest text-stone-500 self-end">
          Art · Culture · Ideas · Life
        </p>

      </div>

    </section>
  );
}

export default Hero;
