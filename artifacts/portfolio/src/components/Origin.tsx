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
    <section className="py-20 relative bg-zinc-950 border-t border-white/5 overflow-hidden">

      {/* Animated geometry */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-10 right-16 w-32 h-32 border border-primary/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-16 h-16 border border-white/5"
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-2 h-2 rounded-full bg-primary/40"
          animate={{ scale: [1, 2.5, 1], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Decorative panel — desktop only */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <FadeIn direction="right">
              <div className="aspect-[4/5] w-full border border-white/10 relative p-6 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full" />
                <div className="w-8 h-8 border-t border-l border-white/30" />
                <div className="self-end w-8 h-8 border-b border-r border-primary" />
                <div className="absolute inset-0 pointer-events-none">
                  <div className="w-[1px] h-full bg-white/5 absolute left-1/3" />
                  <div className="w-full h-[1px] bg-white/5 absolute top-2/3" />
                </div>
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
                <div className="absolute bottom-8 left-8 space-y-4">
                  <div>
                    <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Career span</div>
                    <div className="text-2xl font-bold">1.5+ yrs</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Tracks mastered</div>
                    <div className="text-2xl font-bold">3</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <FadeIn>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span className="font-mono text-sm tracking-widest uppercase text-muted-foreground">Origin</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6 min-h-[2.5em]">
                "<TypewriterText text="I didn't wait for permission to enter this industry." delay={0.4} />"
              </h2>
            </FadeIn>

            <FadeIn delay={0.6}>
              <div className="space-y-4 text-base md:text-lg text-muted-foreground font-light leading-relaxed">
                <p>
                  Started with cold DMs and a spreadsheet. 50+ campaigns a month — no big team, no script — just grinding until the pipeline worked. That's where I learned what most people skip.
                </p>
                <p>
                  Went from barter deals to managing a Bollywood actor with 10M followers, then running ops for one of India's biggest comedy tours. Different worlds. Same brain.
                </p>
                <motion.p
                  className="text-white font-medium"
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  That's how I operate. Brand-first. Creator-fair. Always.
                </motion.p>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
