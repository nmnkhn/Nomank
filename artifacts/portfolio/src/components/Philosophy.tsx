import { FadeIn } from "./FadeIn";

export function Philosophy() {
  return (
    <section className="py-40 relative overflow-hidden bg-black flex items-center justify-center">
      <div className="absolute inset-0 bg-grid-pattern opacity-50"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[2px] bg-primary/20 rotate-45 scale-150"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <FadeIn>
          <div className="font-mono text-primary text-sm tracking-widest uppercase mb-12">The Philosophy</div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <blockquote className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-5xl mx-auto uppercase tracking-tighter text-white">
            "Most people sell follower counts and empty promises.{" "}
            <span className="text-primary">I sell precision, strategy, and results that actually matter.</span>"
          </blockquote>
        </FadeIn>
      </div>
    </section>
  );
}
