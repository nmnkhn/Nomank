import { FadeIn, StaggerContainer, StaggerItem } from "./FadeIn";

const roles = [
  {
    num: "01",
    area: "Influencer Marketing",
    title: "Influencer Marketing Specialist & Founding Member",
    company: "IgotyYou Social",
    location: "Mumbai",
    period: "Nov 2025 – Mar 2026",
    desc: "Joined as a founding team member and built the agency's influencer marketing function from the ground up. Owned end-to-end campaigns across food, hospitality, lifestyle, and events verticals. Ran live influencer activations for restaurants and delivered campaigns for Kapiva and multiple F&B clients across Mumbai.",
  },
  {
    num: "02",
    area: "Influencer Marketing",
    title: "Creator Growth Manager — Brand & Growth Dept",
    company: "PerfX.App",
    location: "Mumbai",
    period: "Oct 2025 – Nov 2025",
    desc: "Drove 100+ new content publications monthly, scaling to 200+ post-probation. Identified, onboarded, and nurtured top-tier influencers for ROI-driven campaigns. Reported directly to the Project Head on performance metrics and campaign optimisation strategy.",
  },
  {
    num: "03",
    area: "Influencer Marketing",
    title: "Outreach Specialist",
    company: "Bartergram",
    location: "Mumbai",
    period: "Mar 2025 – Oct 2025",
    desc: "Led end-to-end influencer outreach for 50+ brand campaigns monthly. Negotiated barter and paid collaborations, coordinated multi-city activations, and mentored a team of 3 interns. Leveraged AI tools (ChatGPT, Veo, Ideogram) and CRMs (Qoruz, Hashfame) for maximum scale.",
  },
];

export function Roles() {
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

        <StaggerContainer className="space-y-0 divide-y divide-white/5">
          {roles.map((role, i) => (
            <StaggerItem key={i}>
              <div className="group py-10 grid grid-cols-1 md:grid-cols-12 gap-6 hover:bg-white/[0.02] transition-colors duration-300 px-2 -mx-2">
                <div className="md:col-span-1 font-mono text-primary text-sm pt-1">{role.num}</div>
                <div className="md:col-span-5">
                  <h3 className="text-xl font-bold mb-1">{role.title}</h3>
                  <p className="font-mono text-sm text-muted-foreground">
                    {role.company} · {role.location} | {role.period}
                  </p>
                </div>
                <div className="md:col-span-6 text-muted-foreground font-light leading-relaxed">
                  {role.desc}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
