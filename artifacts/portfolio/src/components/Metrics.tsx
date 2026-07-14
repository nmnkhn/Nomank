import { StaggerContainer, StaggerItem, FadeIn } from "./FadeIn";

export function Metrics() {
  const stats = [
    { value: "700+", label: "Creators in 48–72 hrs", desc: "Flipkart Big Billion Days — outreached, negotiated & executed without missing a single posting slot." },
    { value: "50+", label: "Brand Campaigns / Month", desc: "End-to-end outreach, barter & paid collaborations across Beauty, FMCG, Tech, Food and more." },
    { value: "₹5L+", label: "Brand Deals Closed", desc: "Managing Siddharth Nigam — 10M+ follower creator & Bollywood actor. Zero missed deliverables." },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="glow-line absolute top-0"></div>

      <div className="container mx-auto px-6">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <StaggerItem key={i} className="group">
              <div className="p-8 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors duration-500 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500 blur-[40px]"></div>
                <div className="font-mono text-sm text-primary mb-6">0{i + 1}</div>
                <div className="text-5xl md:text-6xl font-bold tracking-tighter mb-4">{stat.value}</div>
                <div className="text-xl font-medium mb-2">{stat.label}</div>
                <div className="text-muted-foreground text-sm font-light">{stat.desc}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <div className="glow-line absolute bottom-0"></div>
    </section>
  );
}
