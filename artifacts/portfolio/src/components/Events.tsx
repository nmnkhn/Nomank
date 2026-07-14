import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "./FadeIn";

function SpotlightSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [active, setActive] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current!.getBoundingClientRect();
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className="relative overflow-hidden"
    >
      {/* Spotlight overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(circle 350px at ${pos.x}% ${pos.y}%, rgba(220,80,50,0.08) 0%, transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
}

const sponsors = ["Mastercard", "Snitch", "Teachers Whisky"];

export function Events() {
  return (
    <section className="py-32 relative border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="font-mono text-xs text-primary tracking-widest uppercase mb-4">03 — Events, Live Touring &amp; Production</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-20 leading-[0.9]">
            On-Ground.<br />On-Tour.<br />On-Brand.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Zakir Khan spotlight card */}
          <FadeIn>
            <SpotlightSection>
              <motion.div
                whileHover={{ borderColor: "rgba(255,215,0,0.3)" }}
                className="border border-white/10 bg-white/[0.02] p-8 h-full relative"
              >
                {/* Star badge */}
                <div className="flex items-center gap-2 font-mono text-xs text-yellow-400 uppercase tracking-widest mb-4">
                  <motion.span
                    animate={{ rotate: [0, 20, -20, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  >⭐</motion.span>
                  <span>Featured</span>
                </div>

                <h3 className="text-2xl font-bold mb-2">Zakir Khan — "Papa Yaar" Live Tour</h3>
                <p className="font-mono text-sm text-primary mb-6">2026</p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Supervisory role across operations for one of India's biggest stand-up comedy tours. Managed hospitality, logistics, production, and operations supervision. Handled brand management for sponsors.
                </p>

                {/* Sponsors */}
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3">Sponsors Managed</div>
                <div className="flex flex-wrap gap-3">
                  {sponsors.map((s, i) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.15, type: "spring", stiffness: 200 }}
                      whileHover={{ scale: 1.08, borderColor: "rgba(255,215,0,0.5)" }}
                      className="border border-white/20 font-mono text-sm px-4 py-2 text-white cursor-default"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>

                {/* Decorative corner */}
                <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-yellow-400/20" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-yellow-400/20" />
              </motion.div>
            </SpotlightSection>
          </FadeIn>

          {/* Right column */}
          <FadeIn delay={0.2}>
            <div className="flex flex-col gap-8">
              <motion.div
                whileHover={{ borderColor: "rgba(220,80,50,0.2)" }}
                transition={{ duration: 0.3 }}
                className="border border-white/5 bg-white/[0.01] p-8"
              >
                <h3 className="text-xl font-bold mb-1">Freelance Event Manager</h3>
                <p className="font-mono text-sm text-primary mb-4">Jan – Jun 2024</p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Managed brand activations and celebrity events across Mumbai. Coordinated weddings, airport transfers, flea markets, and concerts. Negotiated vendor contracts, ran on-site teams, and delivered flawless execution.
                </p>
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3">Brands &amp; Events</div>
                <div className="flex flex-wrap gap-2">
                  {["Pulse", "Medimix", "College Fests", "Celebrity Events"].map(b => (
                    <motion.span
                      key={b}
                      whileHover={{ backgroundColor: "rgba(220,80,50,0.1)" }}
                      className="text-sm text-white/70 border border-white/10 px-3 py-1.5 font-mono cursor-default"
                    >
                      {b}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Quote card */}
              <motion.div
                whileHover={{ borderColor: "rgba(220,80,50,0.5)", backgroundColor: "rgba(220,80,50,0.06)" }}
                transition={{ duration: 0.3 }}
                className="border border-primary/30 bg-primary/5 p-8"
              >
                <div className="font-mono text-xs text-primary uppercase tracking-widest mb-4">The Standard</div>
                <blockquote className="text-2xl font-bold leading-tight text-white">
                  "Let's build something real.<br />
                  <motion.span
                    className="inline-block text-primary"
                    animate={{ opacity: [1, 0.6, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  >
                    Brand-first. Creator-fair. Always."
                  </motion.span>
                </blockquote>
              </motion.div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
