import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "./FadeIn";
import { Counter } from "./Animations";

const metrics = [
  { label: "CPM · CPV · CPE",           icon: "📊" },
  { label: "Reach vs Impressions",       icon: "👁" },
  { label: "ROI · Conversion Tracking", icon: "💰" },
  { label: "Story Views · Swipe-Up",    icon: "📱" },
];

const verticals = ["Beauty", "Lifestyle", "FMCG", "Tech", "Food", "Hospitality", "Fashion", "Mom & Baby", "Entertainment", "Travel", "Cultural Events"];
const tools     = ["Qoruz", "Hashfame", "Airtable", "CreatorIQ", "ChatGPT", "Claude", "Veo", "Ideogram", "Instagram Insights", "YouTube Analytics"];

function MetricCard({ m }: { m: typeof metrics[0] }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -4, backgroundColor: "rgba(220,80,50,0.18)" }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className="bg-primary/10 border border-primary/30 font-bold p-5 text-sm leading-tight flex items-center gap-3 cursor-default"
    >
      <span className="text-2xl">{m.icon}</span>
      <span>{m.label}</span>
    </motion.div>
  );
}

export function Flagship() {
  const numRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(numRef, { once: true });

  return (
    <section className="py-14 md:py-20 relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40 pointer-events-none" />

      <div className="absolute top-1/2 right-0 -translate-y-1/2 pointer-events-none opacity-10">
        <motion.div
          className="w-[400px] h-[400px] border border-primary rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="font-mono text-xs text-primary tracking-widest uppercase mb-3">Flagship · Campaigns</div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase mb-8 md:mb-12">
            Flagship Campaign &amp;<br />Performance Stack.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left — Flipkart */}
          <FadeIn>
            <motion.div
              whileHover={{ borderColor: "rgba(220,80,50,0.7)", backgroundColor: "rgba(220,80,50,0.06)" }}
              transition={{ duration: 0.3 }}
              className="border border-primary/40 bg-primary/5 p-8 mb-0"
            >
              <div className="font-mono text-xs text-primary uppercase tracking-widest mb-3">Flagship</div>
              <h3 className="text-2xl font-bold mb-3">Flipkart Big Billion Days</h3>
              <p className="text-muted-foreground leading-relaxed mb-8 text-base">
                Largest creator push I've run — under a 48–72 hour window, no margin for error. Built backup pools, ran parallel negotiation threads, re-onboarded drop-outs on the fly. Not a single slot missed.
              </p>
              <div ref={numRef}>
                <div className="text-7xl md:text-8xl font-bold tracking-tighter">
                  {inView ? <Counter target={700} suffix="+" /> : "0"}
                </div>
                <div className="text-muted-foreground font-mono text-sm mt-2 uppercase tracking-wider">
                  creators outreached, negotiated &amp; executed
                </div>
              </div>
            </motion.div>
          </FadeIn>

          {/* Right — metrics + tools */}
          <div className="space-y-8">
            <FadeIn delay={0.1}>
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3">Metrics I track</div>
              <div className="grid grid-cols-2 gap-3">
                {metrics.map((m, i) => <MetricCard key={i} m={m} />)}
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3">Verticals</div>
              <div className="flex flex-wrap gap-2">
                {verticals.map(v => (
                  <motion.span
                    key={v}
                    whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                    className="text-sm text-white/70 border border-white/10 px-3 py-1.5 cursor-default"
                  >
                    {v}
                  </motion.span>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3">Tools &amp; CRMs</div>
              <div className="flex flex-wrap gap-2">
                {tools.map(t => (
                  <motion.span
                    key={t}
                    whileHover={{ backgroundColor: "rgba(220,80,50,0.1)", borderColor: "rgba(220,80,50,0.4)" }}
                    className="text-sm font-mono text-white/60 border border-white/5 px-3 py-1.5 cursor-default transition-colors"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Pull quote */}
        <FadeIn delay={0.2}>
          <div className="mt-16 border-l-2 border-primary pl-6 max-w-2xl">
            <p className="text-xl md:text-2xl font-light text-white/80 leading-relaxed italic">
              "Content builds relationships. Relationships are built on trust. Trust drives revenue."
            </p>
            <div className="mt-3 font-mono text-xs text-primary uppercase tracking-widest">— Andrew Davis</div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
