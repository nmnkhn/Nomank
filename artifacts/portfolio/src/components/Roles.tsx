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
    desc: "Joined as a founding team member and built the agency's influencer marketing function from the ground up. Owned end-to-end campaigns across food, hospitality, lifestyle, and events verticals. Ran live influencer activations for restaurants and delivered campaigns for Kapiva and multiple F&B clients across Mumbai.",
    tags: ["Founding member", "End-to-end campaigns", "F&B verticals"],
  },
  {
    num: "02",
    title: "Creator Growth Manager — Brand & Growth Dept",
    company: "PerfX.App",
    location: "Mumbai",
    period: "Oct 2025 – Nov 2025",
    desc: "Drove 100+ new content publications monthly, scaling to 200+ post-probation. Identified, onboarded, and nurtured top-tier influencers for ROI-driven campaigns. Reported directly to the Project Head on performance metrics and campaign optimisation strategy.",
    tags: ["200+ pubs / month", "ROI campaigns", "Direct to Project Head"],
  },
  {
    num: "03",
    title: "Outreach Specialist",
    company: "Bartergram",
    location: "Mumbai",
    period: "Mar 2025 – Oct 2025",
    desc: "Led end-to-end influencer outreach for 50+ brand campaigns monthly. Negotiated barter and paid collaborations, coordinated multi-city activations, and mentored a team of 3 interns. Leveraged AI tools (ChatGPT, Veo, Ideogram) and CRMs (Qoruz, Hashfame) for maximum scale.",
    tags: ["50+ campaigns/mo", "Team lead", "AI-augmented ops"],
  },
];

function RoleRow({ role, i }: { role: typeof roles[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: i * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group grid grid-cols-1 md:grid-cols-12 gap-6 py-10 hover:bg-white/[0.02] transition-colors duration-300 px-4 -mx-4 relative"
    >
      {/* Animated left border on hover */}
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
    <section className="py-32 relative bg-zinc-950 border-t border-white/5">
      <div className="container mx-auto px-6">
        <FadeIn>
          <div className="font-mono text-xs text-primary tracking-widest uppercase mb-4">01 — Influencer Marketing</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-4">
            Roles, Scale &amp; Operations.
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mb-20">
            Three high-velocity roles that built a complete influencer marketing skill stack — from strategy and outreach to execution, optimisation, and team leadership.
          </p>
        </FadeIn>

        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <div ref={lineRef} className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/5 hidden md:block">
            <motion.div
              className="w-full bg-primary"
              style={{ height: inView ? "100%" : "0%" }}
              animate={inView ? { height: "100%" } : {}}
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
    </section>
  );
}
