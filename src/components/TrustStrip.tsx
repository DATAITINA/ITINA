import { Animated } from "@/hooks/use-scroll-animation";

const TrustStrip = () => {
  return (
    <section className="py-20 border-y border-foreground/[0.06]">
      <div className="container max-w-4xl text-center px-6">
        <Animated animation="fade-up">
          <p className="text-xl md:text-2xl font-medium tracking-tight">
            Built for real-world problems.{" "}
            <span className="text-muted-foreground">Designed for clarity.</span>
          </p>
        </Animated>
        <Animated animation="fade-up" delay={0.15}>
          <p className="mt-4 text-sm text-muted-foreground tracking-wide">
            Used by forward-thinking students and teams
          </p>
        </Animated>
      </div>
    </section>
  );
};

export default TrustStrip;
