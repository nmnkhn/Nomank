import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FadeIn } from "./FadeIn";
import { Counter } from "./Animations";

const stats = [
  {
    value: 700, suffix: "+", prefix: "",
    label: "Creators in 48–72 hrs",
    sub: "Flipkart Big Billion Days",
    desc: "Outreached, negotiated & executed without missing a single posting slot.",
  },
  {
    value: 50, suffix: "+", prefix: "",
    label: "Brand Campaigns / Month",
    sub: "At peak velocity",
    desc: "End-to-end outreach, barter & paid collaborations across Beauty, FMCG, Tech, Food and more.",
  },
  {
    value: 5, suffix: "L+", prefix: "₹",
    label: "Brand Deals Closed",
    sub: "Siddharth Nigam",
    desc: "Managing a 10M+ follower creator & Bollywood actor. Zero missed deliverables.",
  },
];

function TiltStat({ stat, i }: { stat: typeof stats[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sx = useSpring(rawX, { stiffness: 150, damping: 18 });
  const sy = useSpring(rawY, { stiffness: 150, damping: 18 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current!.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top)  / r.height - 0.5);
  };
  const onLeave = () => { rawX.set(0); rawY.set(0); setHovered(false); };

  return (
    <div style={{ perspective: 800 }}>
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="p-8 border border-white/5 bg-white/[0.01] h-full relative overflow-hidden cursor-default group"
      >
        {/* Glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={hovered ? { opacity: 1 } : { opacity: 0 }}
          style={{
            background: "radial-gradient(circle at 60% 30%, rgba(220,80,50,0.15), transparent 70%)",
          }}
        />

        {/* Number */}
        <motion.div
          style={{ translateZ: 20 }}
          className="font-mono text-sm text-primary mb-6"
        >
          0{i + 1}
        </motion.div>

        <div className="text-5xl md:text-6xl font-bold tracking-tighter mb-1">
          <Counter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
        </div>
        <div className="text-xl font-medium mb-1">{stat.label}</div>
        <div className="font-mono text-xs text-primary mb-4">{stat.sub}</div>
        <div className="text-muted-foreground text-sm font-light">{stat.desc}</div>

        {/* Bottom accent */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] bg-primary"
          initial={{ width: 0 }}
          animate={hovered ? { width: "100%" } : { width: 0 }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>
    </div>
  );
}

export function Metrics() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="glow-line absolute top-0" />
      <div className="container mx-auto px-6">
        <FadeIn>
          <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-12">By the numbers</div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <TiltStat stat={stat} i={i} />
            </motion.div>
          ))}
        </div>
      </div>
      <div className="glow-line absolute bottom-0" />
    </section>
  );
}
