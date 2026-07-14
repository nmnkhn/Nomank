import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FadeIn } from "./FadeIn";

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const t = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 28);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(t);
  }, [inView, text, delay]);

  return (
    <span ref={ref}>
      {displayed}
      {displayed.length < text.length && inView && (
        <span className="inline-block w-[2px] h-[0.9em] bg-primary align-middle ml-[2px] animate-blink" />
      )}
    </span>
  );
}

export function Origin() {
  return (
    <section className="py-32 relative bg-zinc-950 border-t border-white/5 overflow-hidden">

      {/* Animated geometry background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-40 h-40 border border-primary/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 left-16 w-24 h-24 border border-white/5"
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-2 h-2 rounded-full bg-primary/40"
          animate={{ scale: [1, 2, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/3 left-1/4 w-1 h-1 rounded-full bg-white/30"
          animate={{ scale: [1, 3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Decorative 3D panel */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <FadeIn direction="right">
              <div className="aspect-[4/5] w-full border border-white/10 relative p-6 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full" />

                {/* Corner accents */}
                <div className="w-8 h-8 border-t border-l border-white/30" />
                <div className="self-end w-8 h-8 border-b border-r border-primary" />

                {/* Grid lines */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="w-[1px] h-full bg-white/5 absolute left-1/3" />
                  <div className="w-full h-[1px] bg-white/5 absolute top-2/3" />
                </div>

                {/* Center monogram */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    className="font-bold tracking-tighter text-white/5 select-none"
                    style={{ fontSize: "9rem", lineHeight: 1 }}
                    animate={{ opacity: [0.04, 0.1, 0.04] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    NK
                  </motion.span>
                </div>

                {/* Stats inside the box */}
                <div className="absolute bottom-8 left-8 space-y-4">
                  <div>
                    <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Career span</div>
                    <div className="text-2xl font-bold">1.5+ yrs</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Roles mastered</div>
                    <div className="text-2xl font-bold">3 tracks</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span className="font-mono text-sm tracking-widest uppercase text-muted-foreground">Origin</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8 min-h-[2.5em]">
                "<TypewriterText text="I didn't wait for permission to enter this industry." delay={0.4} />"
              </h2>
            </FadeIn>

            <FadeIn delay={0.6}>
              <div className="space-y-6 text-lg md:text-xl text-muted-foreground font-light">
                <p>
                  I started in outreach — running 50+ brand campaigns a month, building creator pipelines from nothing, mentoring interns, and learning every tool in the stack. No shortcuts. Just reps.
                </p>
                <p>
                  From negotiating barter deals at Bartergram to managing a 10M+ Bollywood creator, to running operations for one of India's biggest live comedy tours — every role was a system I had to build from scratch.
                </p>
                <p>
                  That's the standard I hold.{" "}
                  <motion.span
                    className="text-white font-medium inline-block"
                    whileHover={{ color: "hsl(11 90% 55%)", scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    Brand-first. Creator-fair. Always.
                  </motion.span>
                </p>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
