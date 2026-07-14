import { FadeIn, StaggerContainer, StaggerItem } from "./FadeIn";

const otherCampaigns = [
  "Nexxus", "NBA Fan-Fest", "Pantaloons", "Parachute", "Ponds",
  "Philips", "Paytm", "Mogu Mogu", "Disney Jr.", "Air Arabia",
  "Zebronics", "Kingfisher", "IPL", "Standard Chartered", "BMW", "Cars24",
];

const metrics = [
  { label: "CPM · CPV · CPE" },
  { label: "Reach vs Impressions" },
  { label: "ROI · Conversion Tracking" },
  { label: "Story Views · Swipe-Up Rate" },
];

const verticals = [
  "Beauty", "Lifestyle", "FMCG", "Tech", "Food", "Hospitality",
  "Fashion", "Mom & Baby", "Entertainment", "Travel", "Cultural Events",
];

const tools = [
  "Qoruz", "Hashfame", "Airtable", "CreatorIQ", "ChatGPT",
  "Claude", "Veo", "Ideogram", "Instagram Insights", "YouTube Analytics",
];

export function Flagship() {
  return (
    <section className="py-32 relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="container mx-auto px-6 relative z-10">

        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-4">
            Flagship Campaign &amp;<br />Performance Metrics.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">

          {/* Left — Flipkart */}
          <FadeIn>
            <div className="border border-primary/40 bg-primary/5 p-8 mb-8">
              <div className="font-mono text-xs text-primary uppercase tracking-widest mb-3">Flagship</div>
              <h3 className="text-2xl font-bold mb-3">Flipkart Big Billion Days</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                One of the largest creator mobilisations under extreme time pressure. Built backup pools in parallel, ran simultaneous negotiation threads, and re-onboarded drop-outs in real time — without missing a single posting slot across the entire campaign window.
              </p>
              <div>
                <div className="text-7xl md:text-8xl font-bold tracking-tighter">700+</div>
                <div className="text-muted-foreground font-mono text-sm mt-2 uppercase tracking-wider">
                  creators outreached, negotiated &amp; executed in 48–72 hours
                </div>
              </div>
            </div>

            <div>
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">Other Campaigns</div>
              <div className="flex flex-wrap gap-2">
                {otherCampaigns.map((c) => (
                  <span key={c} className="font-mono text-sm text-white/70 after:content-['·'] after:ml-2 after:text-white/20 last:after:content-['']">{c}</span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right — metrics grid */}
          <div className="space-y-10">
            <FadeIn delay={0.1}>
              <div>
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">Metrics Tracked</div>
                <StaggerContainer className="grid grid-cols-2 gap-3">
                  {metrics.map((m, i) => (
                    <StaggerItem key={i}>
                      <div className="bg-primary text-black font-bold p-4 text-sm leading-tight">{m.label}</div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div>
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">Verticals</div>
                <p className="text-white/80 leading-relaxed">
                  {verticals.join(" · ")}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div>
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">Tools &amp; CRMs</div>
                <p className="text-white/80 leading-relaxed">
                  {tools.join(" · ")}
                </p>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
