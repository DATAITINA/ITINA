import { Button } from "@/components/ui/button";
import NeuralVisualization from "./NeuralVisualization";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <NeuralVisualization />
      
      {/* Subtle radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-foreground/[0.02] rounded-full blur-[120px]" />

      <div className="relative z-10 container max-w-4xl text-center px-6">
        <div
          className="opacity-0 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="inline-block text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8 font-medium">
            Intelligence Through Innovation
          </span>
        </div>

        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tighter opacity-0 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          AI systems that think,
          <br />
          automate, and decide.
        </h1>

        <p
          className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          ITINΛ builds intelligent systems that turn messy data into clear
          decisions and automate repetitive work for businesses and individuals.
        </p>

        <div
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          <Button variant="hero" size="xl">
            Get Early Access
          </Button>
          <Button variant="hero-outline" size="xl">
            See How It Works
          </Button>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
