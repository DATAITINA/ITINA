import { Upload, Cpu, BarChart3 } from "lucide-react";
import { Animated } from "@/hooks/use-scroll-animation";

const steps = [
  {
    icon: Upload,
    number: "01",
    title: "Collect data",
    description: "Gather feedback, metrics, or any unstructured data from your sources.",
  },
  {
    icon: Cpu,
    number: "02",
    title: "AI analyzes patterns",
    description: "Our models parse, classify, and find hidden patterns across your data.",
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Get clear insights",
    description: "Receive structured, actionable insights ready to drive decisions.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-32 px-6">
      <div className="container max-w-5xl">
        <Animated animation="fade-up">
          <div className="text-center mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-medium">
              Process
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tighter">
              How it works
            </h2>
          </div>
        </Animated>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, i) => (
            <Animated key={i} animation="fade-up" delay={i * 0.15}>
              <div className="text-center">
                <div className="w-14 h-14 rounded-xl bg-foreground/[0.04] border border-foreground/[0.06] flex items-center justify-center mx-auto mb-6">
                  <step.icon className="w-6 h-6 text-foreground/70" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-mono text-muted-foreground">{step.number}</span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </Animated>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
