import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "./FadeIn";

const QUOTE_WORDS = "Most people sell follower counts and empty promises.".split(" ");
const HIGHLIGHT   = "I sell precision, strategy, and results that actually matter.".split(" ");

function Word({ word, i, total }: { word: string; i: number; total: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.6"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.1, 1]);
  const y       = useTransform(scrollYProgress, [0, 1], [12, 0]);

  return (
    <motion.span
      ref={ref}
      style={{ opacity, y, display: "inline-block", marginRight: "0.3em" }}
    >
      {word}
    </motion.span>
  );
}

function HighlightWord({ word, i }: { word: string; i: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.1, 1]);
  const color   = useTransform(scrollYProgress, [0, 1], ["rgba(220,80,50,0.2)", "rgba(220,80,50,1)"]);
  const y       = useTransform(scrollYProgress, [0, 1], [16, 0]);

  return (
    <motion.span
      ref={ref}
      style={{ opacity, color, y, display: "inline-block", marginRight: "0.3em" }}
    >
      {word}
    </motion.span>
  );
}

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["-5%", "-30%"]);

  return (
    <section ref={sectionRef} className="py-40 relative overflow-hidden bg-black border-t border-white/5">
      {/* Scroll-linked background marquee */}
      <div className="absolute inset-0 flex items-center overflow-hidden pointer-events-none select-none">
        <motion.div
          className="whitespace-nowrap font-bold uppercase tracking-tighter opacity-[0.03]"
          aria-hidden
          style={{ fontSize: "clamp(4rem, 12vw, 10rem)", lineHeight: 1, x: marqueeX }}
        >
          PRECISION · STRATEGY · RESULTS · PRECISION · STRATEGY · RESULTS · PRECISION · STRATEGY · RESULTS ·
        </motion.div>
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="font-mono text-primary text-sm tracking-widest uppercase mb-16">The Philosophy</div>
        </FadeIn>

        <div className="max-w-5xl">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.15]">
            <span className="text-white/60">
              {QUOTE_WORDS.map((w, i) => (
                <Word key={i} word={w} i={i} total={QUOTE_WORDS.length} />
              ))}
            </span>
            <br />
            <span>
              {HIGHLIGHT.map((w, i) => (
                <HighlightWord key={i} word={w} i={i} />
              ))}
            </span>
          </h2>
        </div>

        {/* Decorative line */}
        <FadeIn delay={0.4} className="mt-20">
          <div className="flex items-center gap-6">
            <div className="h-[1px] w-16 bg-primary" />
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Noman Khan · 2025–2026</span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
