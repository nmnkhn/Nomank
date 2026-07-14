import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "./FadeIn";
import { Counter } from "./Animations";

const otherCampaigns = [
  "Nexxus", "NBA Fan-Fest", "Pantaloons", "Parachute", "Ponds",
  "Philips", "Paytm", "Mogu Mogu", "Disney Jr.", "Air Arabia",
  "Zebronics", "Kingfisher", "IPL", "Standard Chartered", "BMW", "Cars24",
];

const metrics = [
  { label: "CPM · CPV · CPE",           icon: "📊" },
  { label: "Reach vs Impressions",       icon: "👁" },
  { label: "ROI · Conversion Tracking", icon: "💰" },
  { label: "Story Views · Swipe-Up",    icon: "📱" },
];

const verticals = ["Beauty", "Lifestyle", "FMCG", "Tech", "Food", "Hospitality", "Fashion", "Mom & Baby", "Entertainment", "Travel", "Cultural Events"];
const tools     = ["Qoruz", "Hashfame", "Airtable", "CreatorIQ", "ChatGPT", "Claude", "Veo", "Ideogram", "Instagram Insights", "YouTube Analytics"];

function BrandTag({ name }: { name: string }) {
  return (
    <motion.span
      whileHover={{ scale: 1.12, color: "hsl(11 90% 65%)" }}
      whileTap={{ scale: 0.96 }}
      data-cursor-grow
      className="font-mono text-sm text-white/60 cursor-pointer transition-colors"
    >
      {name}
    </motion.span>
  );
}

function MetricCard({ m, i }: { m: typeof metrics[0]; i: number }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -4, backgroundColor: "rgba(220,80,50,0.2)" }}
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
  const inView = useInView(numRef, { once: true });

  return (
    <section className="py-32 relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40 pointer-events-none" />

      {/* Decorative rotating ring */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 pointer-events-none opacity-10">
        <motion.div
          className="w-[500px] h-[500px] border border-primary rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="font-mono text-xs text-primary tracking-widest uppercase mb-4">Flagship · Campaigns</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-4">
            Flagship Campaign &amp;<br />Performance Metrics.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">

          {/* Left */}
          <FadeIn>
            <motion.div
              whileHover={{ borderColor: "rgba(220,80,50,0.7)", backgroundColor: "rgba(220,80,50,0.06)" }}
              transition={{ duration: 0.3 }}
              className="border border-primary/40 bg-primary/5 p-8 mb-8"
            >
              <div className="font-mono text-xs text-primary uppercase tracking-widest mb-3">Flagship</div>
              <h3 className="text-2xl font-bold mb-3">Flipkart Big Billion Days</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                One of the largest creator mobilisations under extreme time pressure. Built backup pools in parallel, ran simultaneous negotiation threads, and re-onboarded drop-outs in real time — without missing a single posting slot.
              </p>
              <div ref={numRef}>
                <div className="text-7xl md:text-8xl font-bold tracking-tighter">
                  {inView ? <Counter target={700} suffix="+" /> : "0"}
                </div>
                <div className="text-muted-foreground font-mono text-sm mt-2 uppercase tracking-wider">
                  creators outreached, negotiated &amp; executed in 48–72 hours
                </div>
              </div>
            </motion.div>

            {/* Campaigns grid */}
            <div>
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">Other Campaigns</div>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {otherCampaigns.map((c, i) => (
                  <span key={c} className="flex items-center gap-3">
                    <BrandTag name={c} />
                    {i < otherCampaigns.length - 1 && <span className="text-white/15">·</span>}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right */}
          <div className="space-y-10">
            <FadeIn delay={0.1}>
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">Metrics Tracked</div>
              <div className="grid grid-cols-2 gap-3">
                {metrics.map((m, i) => <MetricCard key={i} m={m} i={i} />)}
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
      </div>
    </section>
  );
}
