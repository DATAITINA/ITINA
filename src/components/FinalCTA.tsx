import { Button } from "@/components/ui/button";
import { Animated } from "@/hooks/use-scroll-animation";

const FinalCTA = () => {
  return (
    <section className="py-32 px-6">
      <div className="container max-w-3xl text-center">
        <Animated animation="scale">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Stop guessing.
            <br />
            <span className="text-muted-foreground">Start knowing.</span>
          </h2>
        </Animated>
        <Animated animation="fade-up" delay={0.2}>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl">
              Get Early Access
            </Button>
            <Button variant="hero-outline" size="xl">
              Join Waitlist
            </Button>
          </div>
        </Animated>
      </div>
    </section>
  );
};

export default FinalCTA;
