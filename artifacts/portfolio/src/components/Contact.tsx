import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "./FadeIn";

/* Magnetic button */
function MagneticButton({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const r = ref.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width  / 2);
    const dy = e.clientY - (r.top  + r.height / 2);
    setPos({ x: dx * 0.35, y: dy * 0.35 });
  };
  const onLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      href={href}
      data-cursor-grow
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative inline-flex items-center justify-center px-10 py-5 bg-white text-black font-bold uppercase tracking-wider overflow-hidden"
    >
      <div className="absolute inset-0 w-full h-full bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[0.21,0.47,0.32,0.98]" />
      <span className="relative group-hover:text-white transition-colors duration-300 text-lg">{children}</span>
    </motion.a>
  );
}

function ContactRow({ label, value, href, mono = false }: { label: string; value: string; href: string; mono?: boolean }) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      data-cursor-grow
      className="group flex items-center justify-between border-b border-white/10 pb-6 hover:border-primary/50 transition-all duration-300"
      whileHover={{ x: 4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div>
        <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">{label}</div>
        <div className={`text-xl md:text-2xl font-medium break-all ${mono ? "font-mono" : ""}`}>{value}</div>
      </div>
      <motion.div
        className="text-white/30 group-hover:text-primary transition-colors"
        whileHover={{ rotate: 45 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <ArrowUpRight className="w-6 h-6" />
      </motion.div>
    </motion.a>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-14 md:py-24 relative bg-zinc-900 border-t border-white/10 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">

          {/* Left */}
          <div>
            <FadeIn>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-5 leading-[0.85]">
                Make<br />Your<br />Move.
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-base md:text-xl text-muted-foreground font-light max-w-md mb-8 md:mb-12">
                Based in Mumbai. Open to relocation. Ready to build something real.
              </p>
              <MagneticButton href="mailto:nomankhan60496@gmail.com">
                Get in touch
              </MagneticButton>
            </FadeIn>
            <FadeIn delay={0.4} className="mt-10 hidden lg:block">
              <div className="rounded-lg overflow-hidden border border-white/10 max-w-xs">
                <img
                  src="https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUydjBqa2VzdmI3eGIzenhnZmx1cDZrOWdybmN0YnBoOW11Nnl0amNqeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xUOxf0EniRe3ll2u8U/giphy.gif"
                  alt=""
                  className="w-full object-cover"
                />
              </div>
            </FadeIn>
          </div>

          {/* Right */}
          <div className="flex flex-col justify-end">
            <FadeIn delay={0.4}>
              <div className="space-y-6 border-l border-white/10 pl-5 md:pl-8">
                <ContactRow label="Phone"    value="+91 81493 23896"             href="tel:+918149323896" />
                <ContactRow label="Email"    value="nomankhan60496@gmail.com"    href="mailto:nomankhan60496@gmail.com" mono />
                <ContactRow label="LinkedIn" value="linkedin.com/in/nomankhan09" href="https://linkedin.com/in/nomankhan09" />

                <div className="pt-4">
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">Location</div>
                  <div className="text-2xl font-medium">Mumbai, India</div>
                  <div className="text-sm text-muted-foreground mt-1 font-mono">Open to relocation</div>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>

        {/* Footer */}
        <FadeIn delay={0.6}>
          <div className="mt-12 md:mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-mono text-muted-foreground uppercase tracking-wider">
            <div>&copy; {new Date().getFullYear()} Noman Khan. All rights reserved.</div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Brand-first. Creator-fair. Always.</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
