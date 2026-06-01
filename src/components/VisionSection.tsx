import { Animated } from "@/hooks/use-scroll-animation";

const VisionSection = () => {
  return (
    <section className="py-32 px-6 border-y border-foreground/[0.06]">
      <div className="container max-w-3xl text-center">
        <Animated animation="fade-in">
          <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-medium">
            Vision
          </span>
        </Animated>
        <Animated animation="fade-up" delay={0.1}>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tighter">
            This is just the beginning.
          </h2>
        </Animated>
        <Animated animation="fade-up" delay={0.2}>
          <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            ITINΛ is building intelligent systems that don't just process
            data—but think, adapt, and collaborate with humans. Neural systems.
            Decision intelligence. A future where AI works with you, not
            instead of you.
          </p>
        </Animated>
      </div>
    </section>
  );
};

export default VisionSection;
