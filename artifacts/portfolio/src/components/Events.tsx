import { FadeIn } from "./FadeIn";

export function Events() {
  return (
    <section className="py-32 relative border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">

        <FadeIn>
          <div className="font-mono text-xs text-primary tracking-widest uppercase mb-4">03 — Events, Live Touring & Production</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-20">
            On-Ground.<br />On-Tour.<br />On-Brand.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Zakir Khan Feature */}
          <FadeIn>
            <div className="border border-white/10 bg-white/[0.02] p-8 h-full">
              <div className="flex items-center gap-2 font-mono text-xs text-yellow-400 uppercase tracking-widest mb-4">
                <span>&#9733;</span>
                <span>Featured</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Zakir Khan — "Papa Yaar" Live Tour</h3>
              <p className="font-mono text-sm text-primary mb-6">2026</p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Supervisory role across operations for one of India's biggest stand-up comedy tours. Managed hospitality, logistics, production, and operations supervision. Handled brand management for sponsors.
              </p>
              <div>
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3">Sponsors Managed</div>
                <div className="flex flex-wrap gap-3">
                  {["Mastercard", "Snitch", "Teachers Whisky"].map((s) => (
                    <span key={s} className="border border-white/20 font-mono text-sm px-4 py-2 text-white">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Freelance */}
          <FadeIn delay={0.2}>
            <div className="flex flex-col gap-8">
              <div className="border border-white/5 bg-white/[0.01] p-8">
                <h3 className="text-xl font-bold mb-1">Freelance Event Manager</h3>
                <p className="font-mono text-sm text-primary mb-4">Jan – Jun 2024</p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Managed brand activations and celebrity events across Mumbai. Coordinated weddings, airport transfers, flea markets, and concerts. Negotiated vendor contracts, ran on-site teams, and delivered flawless execution.
                </p>
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-3">Brands &amp; Events</div>
                <p className="text-white/80">Pulse · Medimix · College Fests · Celebrity Events</p>
              </div>

              <div className="border border-primary/30 bg-primary/5 p-8">
                <div className="font-mono text-xs text-primary uppercase tracking-widest mb-4">The Standard</div>
                <blockquote className="text-2xl font-bold leading-tight text-white">
                  "Let's build something real.<br />
                  <span className="text-primary">Brand-first. Creator-fair. Always."</span>
                </blockquote>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
