import { FadeIn } from "./FadeIn";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden pt-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl">
          <FadeIn delay={0.1} direction="none">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[2px] w-12 bg-primary"></div>
              <span className="font-mono text-primary text-sm tracking-widest uppercase">Mumbai, India</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="text-[12vw] sm:text-[8vw] md:text-8xl lg:text-9xl font-bold leading-[0.85] tracking-tighter uppercase mb-6">
              Noman <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40">Khan.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.4}>
            <p className="text-xl md:text-3xl text-muted-foreground font-light max-w-2xl leading-snug">
              Influencer Marketing Specialist. <br />
              <span className="text-white font-medium">Talent Manager. Events & Production.</span>
            </p>
          </FadeIn>

          <FadeIn delay={0.6}>
            <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-black font-bold uppercase tracking-wider overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[0.21,0.47,0.32,0.98]"></div>
                <span className="relative group-hover:text-white transition-colors duration-300">Initiate Contact</span>
              </a>
              <p className="font-mono text-xs text-muted-foreground max-w-[200px] uppercase tracking-wider">
                Brand-first. Creator-fair. Always.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>

      <FadeIn delay={1} className="absolute bottom-10 left-6 md:left-12">
        <div className="flex flex-col items-center gap-4">
          <span className="font-mono text-[10px] uppercase tracking-widest rotate-90 origin-left translate-x-2 text-muted-foreground">Scroll</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-white/30 to-transparent"></div>
        </div>
      </FadeIn>
    </section>
  );
}
