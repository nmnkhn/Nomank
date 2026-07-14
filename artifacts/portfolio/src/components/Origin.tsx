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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <div className="">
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

          {/* GIF panel */}
          <div className="hidden lg:flex items-center justify-center">
            <FadeIn direction="left">
              <div className="relative rounded-lg overflow-hidden border border-white/10">
                <img
                  src="https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUydWFyOXYxY252NzFhdzJnNDB5a2xmYjNqMTVrNmVwZXpoZHMwNnB5ZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Ta5FB2MLDCb1Njcy1d/giphy.gif"
                  alt=""
                  className="w-full max-w-sm object-cover"
                />
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
