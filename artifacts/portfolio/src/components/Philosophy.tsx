import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "./FadeIn";

const QUOTE_WORDS = "A brand is no longer what we tell the consumer it is —".split(" ");
const HIGHLIGHT_WORDS = "it is what consumers tell each other it is.".split(" ");

function Word({ word }: { word: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.1, 1]);
  const y       = useTransform(scrollYProgress, [0, 1], [14, 0]);
  return <motion.span ref={ref} style={{ opacity, y, display: "inline-block", marginRight: "0.28em" }}>{word}</motion.span>;
}

function RedWord({ word }: { word: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.4"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const color   = useTransform(scrollYProgress, [0, 1], ["rgba(220,80,50,0.15)", "rgba(220,80,50,1)"]);
  const y       = useTransform(scrollYProgress, [0, 1], [16, 0]);
  return <motion.span ref={ref} style={{ opacity, color, y, display: "inline-block", marginRight: "0.28em" }}>{word}</motion.span>;
}

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["-5%", "-30%"]);

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden bg-black border-t border-white/5">
      <div className="absolute inset-0 flex items-center overflow-hidden pointer-events-none select-none">
        <motion.div
          aria-hidden
          className="whitespace-nowrap font-bold uppercase tracking-tighter opacity-[0.03]"
          style={{ fontSize: "clamp(4rem, 12vw, 10rem)", lineHeight: 1, x: marqueeX }}
        >
          PRECISION · STRATEGY · RESULTS · PRECISION · STRATEGY · RESULTS · PRECISION · STRATEGY ·
        </motion.div>
      </div>
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="font-mono text-primary text-sm tracking-widest uppercase mb-12">The Philosophy</div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Quote */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.25]">
              <span className="text-white/60">
                {QUOTE_WORDS.map((w, i) => <Word key={i} word={w} />)}
              </span>
              <br />
              <span>
                {HIGHLIGHT_WORDS.map((w, i) => <RedWord key={i} word={w} />)}
              </span>
            </h2>

            <FadeIn delay={0.4} className="mt-12">
              <div className="flex items-center gap-6">
                <div className="h-[1px] w-16 bg-primary" />
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Noman Khan · Mumbai · 2025–2026</span>
              </div>
            </FadeIn>
          </div>

          {/* GIF */}
          <FadeIn direction="left" className="hidden lg:flex items-center justify-center">
            <div className="rounded-lg overflow-hidden border border-white/10">
              <img
                src="https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUydjBqa2VzdmI3eGIzenhnZmx1cDZrOWdybmN0YnBoOW11Nnl0amNqeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xUOxf0EniRe3ll2u8U/giphy.gif"
                alt=""
                className="w-full max-w-sm object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
