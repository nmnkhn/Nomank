import { FadeIn, StaggerContainer, StaggerItem } from "./FadeIn";

const responsibilities = [
  {
    num: 1,
    title: "Deal Flow & Negotiation",
    desc: "Owned all brand inquiries end-to-end — first response, pitch, rate negotiation, contracting, and delivery tracking. Closed ₹5L+ with zero missed deliverables across every partnership.",
  },
  {
    num: 2,
    title: "Content Team Build-Out",
    desc: "Built a dedicated social media and content team from scratch — hiring workflow, content calendar, and approval pipeline for consistent, high-quality daily output.",
  },
  {
    num: 3,
    title: "New IP Launch — Fitness Channel",
    desc: "Conceived and launched a brand-new fitness-focused YouTube channel centred on gymnastics and athletic training — opening a new audience segment and revenue line from zero.",
  },
  {
    num: 4,
    title: "Instagram & YouTube Ownership",
    desc: "Owned Instagram content strategy end-to-end and managed YouTube channel fully — uploads, thumbnails, descriptions, and posting cadence for consistent growth.",
  },
  {
    num: 5,
    title: "Operations & Scheduling",
    desc: "Managed full schedule, shoots, events, and on-ground coordination across all commitments — ensuring flawless execution at every touchpoint.",
  },
];

export function Talent() {
  return (
    <section className="py-32 relative bg-zinc-950 border-t border-white/5">
      <div className="container mx-auto px-6">

        <FadeIn>
          <div className="font-mono text-xs text-primary tracking-widest uppercase mb-4">02 — Talent & Artist Management</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-tight mb-6">
            Managing a 10M+<br />Creator at the Highest Level.
          </h2>
          <p className="text-white font-semibold text-lg mb-2">
            Talent Manager | Siddharth Nigam | Mar 2026 – May 2026
          </p>
          <p className="text-muted-foreground text-lg max-w-3xl mb-20">
            10M+ follower digital creator & Bollywood actor. Closed <span className="text-white font-semibold">₹5L+ in brand deals end-to-end</span> with zero missed deliverables.
          </p>
        </FadeIn>

        <StaggerContainer className="space-y-4">
          {responsibilities.map((r) => (
            <StaggerItem key={r.num}>
              <div className="group flex gap-6 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-primary/20 transition-all duration-300 p-6 md:p-8">
                <div className="flex-shrink-0 w-10 h-10 bg-primary text-black font-bold text-lg flex items-center justify-center">
                  {r.num}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{r.title}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
