import { useRef, useState, useEffect } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "./FadeIn";

/* ---------- Animated number counter ---------- */
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString("en-IN")}{suffix}</span>;
}

/* ---------- 3-D tilt card ---------- */
function TiltCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const glowX   = useTransform(springX, [-0.5, 0.5], [0, 100]);
  const glowY   = useTransform(springY, [-0.5, 0.5], [0, 100]);

  // Parallax depth layers
  const imgX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const imgY = useTransform(springY, [-0.5, 0.5], [-12, 12]);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current!.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    rawX.set(0); rawY.set(0); setHovered(false);
  }

  return (
    <div
      style={{ perspective: "1000px" }}
      className="relative w-full max-w-sm mx-auto"
    >
      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        className="relative rounded-none overflow-hidden cursor-pointer select-none"
      >
        {/* Glowing radial highlight that follows cursor */}
        <motion.div
          className="absolute inset-0 z-10 pointer-events-none opacity-0 transition-opacity duration-300"
          style={{
            background: useTransform(
              [glowX, glowY],
              ([x, y]) =>
                `radial-gradient(circle 240px at ${x as number}% ${y as number}%, rgba(220,50,30,0.25), transparent 70%)`
            ),
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* Photo layer — moves opposite to tilt for depth */}
        <motion.div style={{ x: imgX, y: imgY }} className="w-full aspect-[3/4] overflow-hidden">
          <img
            src="/siddharth-nigam.png"
            alt="Siddharth Nigam"
            className="w-full h-full object-cover object-top scale-110"
            draggable={false}
          />
        </motion.div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-[2]" />

        {/* Identity tag — floats above image */}
        <motion.div
          style={{ translateZ: 40, transformStyle: "preserve-3d" }}
          className="absolute bottom-0 left-0 right-0 z-[3] p-6"
        >
          <div className="font-mono text-xs text-primary uppercase tracking-widest mb-1">Talent</div>
          <h3 className="text-3xl font-bold leading-tight">Siddharth Nigam</h3>
          <p className="text-white/70 text-sm mt-1">Digital Creator · Bollywood Actor</p>

          {/* Follower bar */}
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-[2px] bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-primary"
                initial={{ width: 0 }}
                whileInView={{ width: "78%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.8, ease: "easeOut", delay: 0.3 }}
              />
            </div>
            <span className="font-mono text-xs text-primary whitespace-nowrap">10M+ followers</span>
          </div>
        </motion.div>

        {/* Floating badge top-right */}
        <motion.div
          style={{ translateZ: 60 }}
          initial={{ opacity: 0, scale: 0.5, y: -10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
          className="absolute top-4 right-4 z-[4] bg-black/80 border border-primary/60 backdrop-blur-sm px-3 py-1.5"
        >
          <span className="font-mono text-xs text-primary">Mar–May 2026</span>
        </motion.div>

        {/* Shine sweep on hover */}
        <motion.div
          className="absolute inset-0 z-[5] pointer-events-none"
          initial={false}
          animate={hovered ? { opacity: [0, 0.15, 0], x: ["-100%", "160%"] } : { opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.6) 50%, transparent 60%)",
          }}
        />
      </motion.div>

      {/* Glow shadow beneath card */}
      <motion.div
        className="absolute -inset-4 -z-10 rounded-full blur-[60px] bg-primary/20 pointer-events-none"
        animate={hovered ? { opacity: 0.8, scale: 1.05 } : { opacity: 0.3, scale: 1 }}
        transition={{ duration: 0.4 }}
      />
    </div>
  );
}

/* ---------- Floating tags marquee ---------- */
const MARQUEE_ITEMS = [
  "₹5L+ Brand Deals Closed",
  "10M+ Follower Creator",
  "Zero Missed Deliverables",
  "Bollywood Actor",
  "Gymnastics YouTube",
  "Deal Flow & Negotiation",
  "Content Team Build-Out",
  "Instagram & YouTube Ownership",
  "New IP Launch",
  "End-to-End Management",
];

function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="relative overflow-hidden py-4 border-y border-white/5 my-16">
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-zinc-950 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-zinc-950 to-transparent pointer-events-none" />
      <motion.div
        className="flex gap-6 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-6 shrink-0">
            <span className="font-mono text-sm text-white/60 uppercase tracking-wider whitespace-nowrap">{item}</span>
            <span className="text-primary text-lg">✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- Responsibility cards ---------- */
const responsibilities = [
  { num: 1, icon: "⚡", title: "Deal Flow & Negotiation", desc: "Owned all brand inquiries end-to-end — first response, pitch, rate negotiation, contracting, and delivery tracking. Closed ₹5L+ with zero missed deliverables." },
  { num: 2, icon: "🎬", title: "Content Team Build-Out",  desc: "Built the social media and content team from scratch — hiring workflow, content calendar, and approval pipeline for consistent, high-quality daily output." },
  { num: 3, icon: "💪", title: "New IP — Fitness Channel", desc: "Conceived and launched a brand-new gymnastics & athletic-training YouTube channel — opening a new audience segment and revenue line from zero." },
  { num: 4, icon: "📱", title: "Instagram & YouTube Ownership", desc: "Managed Instagram strategy end-to-end and owned YouTube fully — uploads, thumbnails, descriptions, and posting cadence for consistent growth." },
  { num: 5, icon: "🗓", title: "Operations & Scheduling",  desc: "Managed full schedule, shoots, events, and on-ground coordination across all commitments — flawless execution at every touchpoint." },
];

/* ---------- Stat cards ---------- */
const stats = [
  { value: 5,   suffix: "L+", prefix: "₹", label: "Brand Deals Closed",    mono: "End-to-end" },
  { value: 10,  suffix: "M+", prefix: "",  label: "Follower Creator Managed", mono: "Siddharth Nigam" },
  { value: 100, suffix: "%",  prefix: "",  label: "Deliverable Completion",  mono: "Zero missed" },
];

/* ============================== MAIN EXPORT ============================== */
export function Talent() {
  return (
    <section className="py-14 md:py-24 relative bg-zinc-900 border-t border-white/5 overflow-hidden">

      {/* Background atmosphere */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <FadeIn>
          <div className="font-mono text-xs text-primary tracking-widest uppercase mb-4">02 — Talent & Artist Management</div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase leading-[0.9] mb-4">
            Managing at<br/>the Highest Level.
          </h2>
          <p className="text-muted-foreground font-mono text-sm mb-0">
            Talent Manager · Mar 2026 – May 2026
          </p>
        </FadeIn>

        <Marquee />

        {/* Main two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start mb-12 md:mb-20">

          {/* LEFT — 3D photo card */}
          <FadeIn direction="right">
            <TiltCard />
            <p className="text-center font-mono text-xs text-white/30 mt-4 uppercase tracking-widest">
              ↕ Hover to interact
            </p>
          </FadeIn>

          {/* RIGHT — Stats + intro */}
          <div>
            <FadeIn delay={0.1}>
              <div className="grid grid-cols-3 gap-2 md:gap-4 mb-8 md:mb-10">
                {stats.map((s, i) => (
                  <div key={i} className="border border-white/5 bg-white/[0.02] p-4 text-center">
                    <div className="text-3xl font-bold tracking-tighter mb-1">
                      {s.prefix}
                      <Counter target={s.value} suffix={s.suffix} />
                    </div>
                    <div className="text-[11px] text-muted-foreground font-mono uppercase tracking-wider leading-tight">{s.label}</div>
                    <div className="text-[10px] text-primary font-mono mt-1">{s.mono}</div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-lg text-muted-foreground font-light leading-relaxed mb-6">
                Siddharth Nigam is a 10M+ follower digital creator and Bollywood actor. As his Talent Manager, I ran the full business — brand deals, content ops, team hiring, and a new YouTube channel launch.
              </p>
              <p className="text-base text-white/80 font-light leading-relaxed">
                Not an assistant. Not a coordinator. A <span className="text-primary font-semibold">full-stack manager</span> who owned revenue, team, and output simultaneously — with zero missed deliverables across every brand partnership.
              </p>
            </FadeIn>

            {/* Highlight pill */}
            <FadeIn delay={0.35}>
              <div className="mt-8 inline-flex items-center gap-3 border border-primary/40 bg-primary/5 px-4 py-3">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-sm text-primary">Closed ₹5L+ in brand deals — zero missed deliverables</span>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Bottom — Responsibility cards */}
        <FadeIn>
          <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-8">What I Did</div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {responsibilities.map((r) => (
            <StaggerItem key={r.num}>
              <motion.div
                whileHover={{ y: -4, borderColor: "rgba(220,50,30,0.4)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group border border-white/5 bg-white/[0.01] p-6 h-full relative overflow-hidden cursor-default"
              >
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl" role="img">{r.icon}</span>
                    <div className="w-6 h-6 bg-primary text-black font-bold text-xs flex items-center justify-center shrink-0">
                      {r.num}
                    </div>
                  </div>
                  <h3 className="text-base font-bold mb-2 leading-tight">{r.title}</h3>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">{r.desc}</p>
                </div>

                {/* Bottom accent line slides in on hover */}
                <motion.div
                  className="absolute bottom-0 left-0 h-[2px] bg-primary"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </motion.div>
            </StaggerItem>
          ))}

          {/* Sixth card — signature */}
          <StaggerItem>
            <div className="border border-primary/30 bg-primary/5 p-6 h-full flex flex-col justify-between">
              <div className="font-mono text-xs text-primary uppercase tracking-widest mb-4">The result</div>
              <blockquote className="text-xl font-bold leading-tight">
                "Brand-first.<br/>Creator-fair.<br/>
                <span className="text-primary">Always."</span>
              </blockquote>
              <div className="mt-6 font-mono text-xs text-white/40">— Noman Khan</div>
            </div>
          </StaggerItem>
        </StaggerContainer>

      </div>
    </section>
  );
}
