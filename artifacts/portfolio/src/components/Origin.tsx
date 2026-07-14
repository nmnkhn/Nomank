import { FadeIn } from "./FadeIn";

export function Origin() {
  return (
    <section className="py-32 relative bg-zinc-950 border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Decorative geometric element */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <FadeIn direction="right">
              <div className="aspect-[4/5] w-full border border-white/10 relative p-6 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full"></div>
                <div className="w-8 h-8 border-t border-l border-white/30"></div>
                <div className="self-end w-8 h-8 border-b border-r border-primary"></div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-[1px] h-full bg-white/5 absolute left-1/3"></div>
                  <div className="w-full h-[1px] bg-white/5 absolute top-2/3"></div>
                  <span className="font-mono text-[100px] text-white/5 font-bold tracking-tighter mix-blend-overlay">NK</span>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="font-mono text-sm tracking-widest uppercase text-muted-foreground">Origin</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
                "I didn't wait for permission to enter this industry."
              </h2>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="space-y-6 text-lg md:text-xl text-muted-foreground font-light">
                <p>
                  I started in outreach — running 50+ brand campaigns a month, building creator pipelines from nothing, mentoring interns, and learning every tool in the stack. No shortcuts. Just reps.
                </p>
                <p>
                  From negotiating barter deals at Bartergram to managing a 10M+ Bollywood creator, to running operations for one of India's biggest live comedy tours — every role was a system I had to build from scratch.
                </p>
                <p>
                  That's the standard I hold. <span className="text-white font-medium">Brand-first. Creator-fair. Always.</span>
                </p>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
