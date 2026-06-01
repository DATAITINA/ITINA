import { Database, Clock, GitFork } from "lucide-react";
import { Animated } from "@/hooks/use-scroll-animation";

const problems = [
  {
    icon: Database,
    title: "Data without insight",
    description: "Data is everywhere, but insights are unclear. Raw numbers don't drive decisions.",
  },
  {
    icon: Clock,
    title: "Repetitive work",
    description: "Work is repetitive and time-consuming. Manual processes drain valuable focus.",
  },
  {
    icon: GitFork,
    title: "Unstructured decisions",
    description: "Decisions are made without structure. Guesswork replaces intelligent analysis.",
  },
];

const ProblemSection = () => {
  return (
    <section className="py-32 px-6">
      <div className="container max-w-5xl">
        <Animated animation="fade-up">
          <div className="max-w-2xl mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-medium">
              The Problem
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tighter">
              Most systems
              <br />
              don't think.
            </h2>
          </div>
        </Animated>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((item, i) => (
            <Animated key={i} animation="fade-up" delay={i * 0.12}>
              <div className="glass-panel p-8 group hover:border-foreground/10 transition-colors duration-300 h-full">
                <item.icon className="w-5 h-5 text-muted-foreground mb-6" strokeWidth={1.5} />
                <h3 className="text-lg font-semibold mb-3 tracking-tight">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Animated>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
