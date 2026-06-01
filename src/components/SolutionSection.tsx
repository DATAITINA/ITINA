import { Brain, Zap, Target } from "lucide-react";
import { Animated } from "@/hooks/use-scroll-animation";

const capabilities = [
  {
    icon: Brain,
    title: "Understand",
    description: "Turn raw data into clear insights. Our AI models parse, classify, and surface what matters.",
  },
  {
    icon: Zap,
    title: "Automate",
    description: "Remove repetitive manual work. Intelligent workflows handle the tedious so you can focus.",
  },
  {
    icon: Target,
    title: "Decide",
    description: "Guide smarter actions with AI. Data-driven recommendations replace guesswork.",
  },
];

const SolutionSection = () => {
  return (
    <section className="py-32 px-6">
      <div className="container max-w-5xl">
        <Animated animation="fade-up">
          <div className="max-w-2xl mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-medium">
              The Solution
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tighter">
              ITINΛ changes that.
            </h2>
          </div>
        </Animated>

        <div className="grid md:grid-cols-3 gap-6">
          {capabilities.map((item, i) => (
            <Animated key={i} animation="scale" delay={i * 0.1}>
              <div className="group relative p-8 rounded-xl border border-foreground/[0.06] hover:border-foreground/10 transition-all duration-300 h-full">
                <div className="absolute inset-0 rounded-xl bg-foreground/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="w-10 h-10 rounded-lg bg-foreground/[0.06] flex items-center justify-center mb-6">
                    <item.icon className="w-5 h-5 text-foreground/80" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 tracking-tight">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Animated>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
