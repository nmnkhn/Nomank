import { FadeIn, StaggerContainer, StaggerItem } from "./FadeIn";
import { Crosshair, Network, BarChart, Target } from "lucide-react";

export function Expertise() {
  const capabilities = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Precision Strategy",
      desc: "Every move calculated. No spraying and praying. We align creator selection strictly with brand objectives."
    },
    {
      icon: <Network className="w-6 h-6" />,
      title: "Creator Economy Mapping",
      desc: "Deep integration with a 2,000+ creator network. We don't just know them, we understand their audiences."
    },
    {
      icon: <Crosshair className="w-6 h-6" />,
      title: "Brand-First Media",
      desc: "Content is secondary to the goal. The goal is moving the needle for the brand. Always."
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      title: "ROI-Led Campaigns",
      desc: "If it doesn't track to a measurable return, it's not a strategy. It's just noise."
    }
  ];

  return (
    <section className="py-32 relative bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter">
              The Arsenal.
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="font-mono text-sm text-muted-foreground max-w-sm uppercase tracking-wider">
              Core competencies engineered for maximum market impact.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
          {capabilities.map((cap, i) => (
            <StaggerItem key={i} className="bg-zinc-950 p-10 md:p-16 hover:bg-white/[0.02] transition-colors duration-500">
              <div className="text-primary mb-8">{cap.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{cap.title}</h3>
              <p className="text-muted-foreground font-light leading-relaxed">{cap.desc}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
