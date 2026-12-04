export default function HeroSection({ sectionRef }) {
  return (
    <section ref={sectionRef} id="home" className="mb-16">
      <h1 className="mb-8 text-center text-5xl font-extrabold tracking-[-0.04em] lg:text-left lg:text-[7.5rem] lg:leading-[0.95]">
        Hi! I'm Nehul
        <span className="text-coral-500">.</span>
        <span className="mt-4 block text-center text-3xl font-bold tracking-[-0.03em] text-gray-500 dark:text-zinc-500 lg:text-left lg:text-[3.6rem] lg:leading-[1.05]">
          What's in the box?{" "}
          <span className="text-zinc-900 dark:text-white">
            I'll find out, thanks.
          </span>
        </span>
      </h1>

      <div className="mx-auto flex max-w-3xl gap-5 px-4 lg:mx-0 lg:p-0">
        <span
          aria-hidden="true"
          className="mt-1.5 hidden w-1 shrink-0 rounded-full bg-gradient-to-b from-coral-500 to-chartreuse-400 lg:block"
        />
        <p className="text-center text-base leading-7 text-gray-600 dark:text-zinc-400 lg:text-left lg:text-xl lg:leading-8">
          Infrastructure and performant systems are my thing. When the problem
          is unclear, I don't guess and I don't panic. I strip it down to{" "}
          <span className="font-semibold text-zinc-900 decoration-coral-500 decoration-2 underline-offset-4 [text-decoration-line:underline] dark:text-white">
            first principles
          </span>
          , figure out what's actually true, and build up from there. The
          result is boring in the best way: it works, it scales, and nobody
          gets paged. I'm curious about how everything works, which is a
          professional hazard and also just a personality.
        </p>
      </div>
    </section>
  );
}
