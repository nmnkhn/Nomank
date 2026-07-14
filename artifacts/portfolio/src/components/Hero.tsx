import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "./FadeIn";

/* floating particle */
function Particle({ x, y, size, delay, color }: { x: number; y: number; size: number; delay: number; color: string }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color }}
      animate={{ y: [0, -30, 0], opacity: [0.15, 0.5, 0.15] }}
      transition={{ duration: 4 + delay * 1.5, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  x: Math.random() * 100, y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 4,
  color: i % 5 === 0 ? "hsl(11 90% 55%)" : "rgba(255,255,255,0.25)",
}));

const ROLES = ["Influencer Marketing Specialist.", "Talent Manager.", "Events Operator."];

export function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const containerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Cycle through roles
  useEffect(() => {
    const t = setInterval(() => setRoleIdx(i => (i + 1) % ROLES.length), 2800);
    return () => clearInterval(t);
  }, []);

  // Cursor-reactive glow
  useEffect(() => {
    const el = containerRef.current;
    const glow = glowRef.current;
    if (!el || !glow) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      glow.style.left = `${e.clientX - rect.left}px`;
      glow.style.top  = `${e.clientY - rect.top}px`;
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden pt-20">
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {PARTICLES.map((p, i) => <Particle key={i} {...p} />)}
      </div>

      {/* Cursor glow */}
      <div
        ref={glowRef}
        className="absolute pointer-events-none transition-all duration-75"
        style={{
          width: 500, height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(220,80,50,0.12) 0%, transparent 70%)",
          transform: "translate(-50%,-50%)",
        }}
      />

      {/* Ambient radial bg */}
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
            <h1 className="text-[13vw] sm:text-[9vw] md:text-8xl lg:text-9xl font-bold leading-[0.85] tracking-tighter uppercase mb-8">
              Noman <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40">Khan.</span>
            </h1>
          </FadeIn>

          {/* Role cycling text */}
          <FadeIn delay={0.4}>
            <div className="text-xl md:text-3xl text-muted-foreground font-light overflow-hidden h-10 md:h-12 relative">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIdx}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="absolute inset-0"
                >
                  {roleIdx === 0 ? ROLES[0] : <span className="text-white font-medium">{ROLES[roleIdx]}</span>}
                </motion.p>
              </AnimatePresence>
            </div>
          </FadeIn>

          <FadeIn delay={0.6}>
            <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <a
                href="#contact"
                data-cursor-grow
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

      {/* Scroll indicator */}
      <FadeIn delay={1} className="absolute bottom-10 left-6 md:left-12">
        <div className="flex flex-col items-center gap-4">
          <span className="font-mono text-[10px] uppercase tracking-widest rotate-90 origin-left translate-x-2 text-muted-foreground">Scroll</span>
          <motion.div
            className="w-[1px] h-16 bg-gradient-to-b from-white/30 to-transparent"
            animate={{ scaleY: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </FadeIn>

      {/* Bottom edge line */}
      <div className="glow-line absolute bottom-0" />
    </section>
  );
}
