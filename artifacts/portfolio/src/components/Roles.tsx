import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "./FadeIn";

const roles = [
  {
    num: "01",
    title: "Influencer Marketing Specialist & Founding Member",
    company: "IgotyYou Social",
    location: "Mumbai",
    period: "Nov 2025 – Mar 2026",
    desc: "Walked in as a founding member with nothing but a brief and built the whole influencer side of the agency. Ran campaigns across food, hospitality, and lifestyle — negotiated, executed, reported. No template. Just figured it out.",
    tags: ["Founding member", "End-to-end campaigns", "F&B verticals"],
  },
  {
    num: "02",
    title: "Creator Growth Manager — Brand & Growth Dept",
    company: "PerfX.App",
    location: "Mumbai",
    period: "Oct 2025 – Nov 2025",
    desc: "100+ content pieces going live every month. Scaled to 200+ after probation. Found the creators, closed the deals, reported straight to the top. Fast pace, zero hand-holding.",
    tags: ["200+ pubs / month", "ROI campaigns", "Direct to Project Head"],
  },
  {
    num: "03",
    title: "Outreach Specialist",
    company: "Bartergram",
    location: "Mumbai",
    period: "Mar 2025 – Oct 2025",
    desc: "50+ brand campaigns every single month. Barter deals, paid collabs, multi-city shoots. Mentored 3 interns. Used every tool — AI, CRMs, instinct — to keep the machine running.",
    tags: ["50+ campaigns/mo", "Team lead", "AI-augmented ops"],
  },
];

const BRANDS = [
  "Flipkart", "Standard Chartered", "BMW", "Cars24", "Kapiva",
  "Pantaloons", "Parachute", "Ponds", "Philips", "Paytm",
  "Mogu Mogu", "Disney Jr.", "Air Arabia", "Zebronics",
  "Kingfisher", "IPL", "NBA Fan-Fest", "Nexxus", "Pulse", "Medimix",
];

function BrandsTicker() {
  const doubled = [...BRANDS, ...BRANDS];
  return (
    <div className="border-t border-b border-white/5 py-6 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-zinc-950 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-zinc-950 to-transparent pointer-events-none" />
      <motion.div
        className="flex gap-0 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((brand, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="font-mono text-sm md:text-base uppercase tracking-widest text-white/50 whitespace-nowrap px-6">
              {brand}
            </span>
            <span className="text-primary text-base">✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function RoleRow({ role, i }: { role: typeof roles[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: i * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group grid grid-cols-1 md:grid-cols-12 gap-6 py-8 hover:bg-white/[0.02] transition-colors duration-300 px-4 -mx-4 relative"
    >
      <motion.div
        className="absolute left-0 top-0 w-[2px] bg-primary"
        initial={{ height: 0 }}
        whileHover={{ height: "100%" }}
        transition={{ duration: 0.3 }}
      />
      <div className="md:col-span-1 font-mono text-primary text-sm pt-1">{role.num}</div>
      <div className="md:col-span-5">
        <h3 className="text-xl font-bold mb-1 group-hover:text-white transition-colors">{role.title}</h3>
        <p className="font-mono text-sm text-muted-foreground mb-4">
          {role.company} · {role.location} | {role.period}
        </p>
        <div className="flex flex-wrap gap-2">
          {role.tags.map(tag => (
            <motion.span
              key={tag}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(220,80,50,0.15)", borderColor: "rgba(220,80,50,0.4)" }}
              className="text-[11px] font-mono uppercase tracking-wider border border-white/10 px-3 py-1 text-white/60 cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
      <div className="md:col-span-6 text-muted-foreground font-light leading-relaxed">
        {role.desc}
      </div>
    </motion.div>
  );
}

export function Roles() {
  const lineRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(lineRef, { once: true });

  return (
    <section className="py-14 md:py-20 relative bg-zinc-950 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <FadeIn>
          <div className="font-mono text-xs text-primary tracking-widest uppercase mb-3">01 — Influencer Marketing</div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase mb-3">
            Roles, Scale &amp; Operations.
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mb-8 md:mb-12">
            Three roles. One through-line: build the system, own the output, don't wait to be told.
          </p>
        </FadeIn>

        <div className="relative">
          <div ref={lineRef} className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/5 hidden md:block">
            <motion.div
              className="w-full bg-primary"
              animate={inView ? { height: "100%" } : { height: "0%" }}
              transition={{ duration: 2.5, ease: "easeOut" }}
            />
          </div>
          <div className="divide-y divide-white/5">
            {roles.map((role, i) => (
              <RoleRow key={i} role={role} i={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Brands ticker */}
      <div className="mt-16">
        <div className="container mx-auto px-6 mb-4">
          <FadeIn>
            <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Track record</div>
            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">Brands Delivered For</h3>
          </FadeIn>
        </div>
        <div className="mt-6">
          <BrandsTicker />
        </div>
      </div>

      {/* Pull quote */}
      <div className="container mx-auto px-4 md:px-6 mt-10 md:mt-16">
        <FadeIn>
          <div className="border-l-2 border-primary pl-5 md:pl-6 max-w-2xl">
            <p className="text-lg md:text-2xl font-light text-white/80 leading-relaxed italic">
              "Good marketing makes the company look smart. Great marketing makes the customer feel smart."
            </p>
            <div className="mt-3 font-mono text-xs text-primary uppercase tracking-widest">— Joe Chernov</div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
