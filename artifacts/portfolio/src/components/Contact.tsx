import { FadeIn } from "./FadeIn";
import { ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 relative bg-zinc-950 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          <div>
            <FadeIn>
              <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter mb-6">
                Make<br />Your<br />Move.
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-xl text-muted-foreground font-light max-w-md">
                Based in Mumbai. Open to relocation. Ready to build something real.
              </p>
            </FadeIn>
          </div>

          <div className="flex flex-col justify-end">
            <FadeIn delay={0.4}>
              <div className="space-y-6 border-l border-white/10 pl-8">

                <a href="tel:+918149323896" className="group flex items-center justify-between border-b border-white/10 pb-6 hover:border-primary transition-colors">
                  <div>
                    <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">Phone</div>
                    <div className="text-2xl font-medium">+91 81493 23896</div>
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-white/30 group-hover:text-primary transition-colors" />
                </a>

                <a href="mailto:nomankhan60496@gmail.com" className="group flex items-center justify-between border-b border-white/10 pb-6 hover:border-primary transition-colors">
                  <div>
                    <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">Email</div>
                    <div className="text-xl md:text-2xl font-medium break-all">nomankhan60496@gmail.com</div>
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-white/30 group-hover:text-primary transition-colors" />
                </a>

                <a href="https://linkedin.com/in/nomankhan09" target="_blank" rel="noreferrer" className="group flex items-center justify-between border-b border-white/10 pb-6 hover:border-primary transition-colors">
                  <div>
                    <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">LinkedIn</div>
                    <div className="text-2xl font-medium">linkedin.com/in/nomankhan09</div>
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-white/30 group-hover:text-primary transition-colors" />
                </a>

                <div className="pt-6">
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">Location</div>
                  <div className="text-2xl font-medium">Mumbai, India</div>
                  <div className="text-sm text-muted-foreground mt-1 font-mono">Open to relocation</div>
                </div>

              </div>
            </FadeIn>
          </div>

        </div>

        <FadeIn delay={0.6}>
          <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-mono text-muted-foreground uppercase tracking-wider">
            <div>&copy; {new Date().getFullYear()} Noman Khan.</div>
            <div>Brand-first. Creator-fair. Always.</div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
