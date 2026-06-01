import { ArrowRight, Upload, Cpu, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Animated } from "@/hooks/use-scroll-animation";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    label: "Input",
    content: '"Students say lectures are too fast"',
  },
  {
    label: "AI Analysis",
    content: "Key Issue: Pace of teaching",
  },
  {
    label: "Insight",
    content: "Suggestion: Introduce real-life examples",
  },
];

const processSteps = [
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

const ProductShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null!);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      const sectionH = el.offsetHeight;
      // 0 at top entering, 1 at bottom leaving
      const raw = (windowH - rect.top) / (windowH + sectionH);
      setScrollProgress(Math.max(0, Math.min(1, raw)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth cubic easing for buttery transition
  const ease = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const enterRaw = Math.max(0, Math.min(1, (scrollProgress - 0.03) / 0.25));
  const exitRaw = Math.max(0, Math.min(1, (scrollProgress - 0.78) / 0.18));
  const bgOpacity = ease(enterRaw) - ease(exitRaw);

  // Interpolate between dark (0,0,0) and warm (245,240,235)
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const r = Math.round(lerp(0, 245, bgOpacity));
  const g = Math.round(lerp(0, 240, bgOpacity));
  const b = Math.round(lerp(0, 235, bgOpacity));

  // Blend all derived colors smoothly instead of snapping
  const textR = Math.round(lerp(255, 26, bgOpacity));
  const textG = Math.round(lerp(255, 26, bgOpacity));
  const textB = Math.round(lerp(255, 26, bgOpacity));
  const textColor = `rgb(${textR}, ${textG}, ${textB})`;

  const mutedR = Math.round(lerp(160, 139, bgOpacity));
  const mutedG = Math.round(lerp(163, 128, bgOpacity));
  const mutedB = Math.round(lerp(175, 120, bgOpacity));
  const mutedColor = `rgb(${mutedR}, ${mutedG}, ${mutedB})`;

  const cardBg = `rgba(${bgOpacity > 0.5 ? '0,0,0' : '255,255,255'}, ${0.03 + bgOpacity * 0.02})`;
  const cardBorder = `rgba(${bgOpacity > 0.5 ? '0,0,0' : '255,255,255'}, ${0.06 + bgOpacity * 0.02})`;
  const accentLine = `rgba(${Math.round(lerp(255, 180, bgOpacity))}, ${Math.round(lerp(255, 160, bgOpacity))}, ${Math.round(lerp(255, 140, bgOpacity))}, ${lerp(0.08, 0.3, bgOpacity).toFixed(2)})`;
  const iconBg = `rgba(${bgOpacity > 0.5 ? '0,0,0' : '255,255,255'}, ${0.05 + bgOpacity * 0.02})`;
  const iconBorder = `rgba(${bgOpacity > 0.5 ? '0,0,0' : '255,255,255'}, ${0.08 + bgOpacity * 0.02})`;

  const isDark = bgOpacity <= 0.5;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: `rgb(${r}, ${g}, ${b})` }}
    >
      {/* Radial wipe — reveals from center as you scroll in */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 120% 80% at 50% 40%, rgba(245, 240, 235, ${bgOpacity * 0.15}) 0%, transparent 70%)`,
          opacity: bgOpacity,
        }}
      />
      {/* Floating warm orbs */}
      <div
        className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none"
        style={{
          background: `radial-gradient(circle, rgba(210, 190, 170, ${bgOpacity * 0.1}), transparent 70%)`,
          transform: `translateY(${(1 - bgOpacity) * 40}px)`,
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
        style={{
          background: `radial-gradient(circle, rgba(190, 170, 150, ${bgOpacity * 0.08}), transparent 70%)`,
          transform: `translateY(${(1 - bgOpacity) * -30}px)`,
        }}
      />

      {/* ── ClassPulse Product Section ── */}
      <div className="py-32 px-6 relative z-10">
        <div className="container max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Animated animation="fade-left">
              <div>
                <span
                  className="text-[11px] tracking-[0.3em] uppercase font-medium transition-colors duration-500"
                  style={{ color: mutedColor }}
                >
                  Product
                </span>
                <div className="mt-6 flex items-center gap-5">
                  <div className="relative group">
                    <div
                      aria-label="ClassPulse logo"
                      className="w-14 h-14 rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg flex items-center justify-center font-bold tracking-tight"
                      style={{
                        backgroundColor: iconBg,
                        border: `1px solid ${iconBorder}`,
                        color: textColor,
                      }}
                    >
                      CP
                    </div>
                  </div>
                  <h2
                    className="text-4xl md:text-5xl font-bold tracking-tighter transition-colors duration-500 leading-[1.1]"
                    style={{ color: textColor }}
                  >
                    Start with
                    <br />
                    ClassPulse.
                  </h2>
                </div>
                <p
                  className="mt-6 text-base leading-relaxed max-w-md transition-colors duration-500"
                  style={{ color: mutedColor }}
                >
                  An AI-powered feedback analyzer that transforms student opinions
                  into structured insights for lecturers and departments.
                </p>
                <Button
                  variant="hero-outline"
                  size="lg"
                  className="mt-8 gap-2 transition-all duration-500"
                  style={{
                    borderColor: isDark ? undefined : "rgba(0,0,0,0.15)",
                    color: textColor,
                  }}
                >
                  Try Demo <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </Animated>

            <Animated animation="fade-right" delay={0.15}>
              <div className="space-y-4">
                {steps.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 transition-all duration-500"
                    style={{
                      transform: `translateX(${Math.max(0, (1 - scrollProgress * 4) * 15 * (i + 1))}px)`,
                      opacity: Math.min(1, scrollProgress * 5 - i * 0.15),
                    }}
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono transition-colors duration-500"
                        style={{
                          border: `1px solid ${accentLine}`,
                          color: mutedColor,
                        }}
                      >
                        {i + 1}
                      </div>
                      {i < steps.length - 1 && (
                        <div
                          className="w-px h-8 mt-2 transition-colors duration-500"
                          style={{ backgroundColor: accentLine }}
                        />
                      )}
                    </div>
                    <div
                      className="p-5 flex-1 rounded-xl backdrop-blur-sm transition-all duration-500"
                      style={{
                        backgroundColor: cardBg,
                        border: `1px solid ${cardBorder}`,
                      }}
                    >
                      <span
                        className="text-[10px] tracking-[0.2em] uppercase font-medium transition-colors duration-500"
                        style={{ color: mutedColor }}
                      >
                        {step.label}
                      </span>
                      <p
                        className="mt-2 text-sm leading-relaxed transition-colors duration-500"
                        style={{ color: i === 0 ? mutedColor : textColor }}
                      >
                        {step.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Animated>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="container max-w-5xl px-6 relative z-10">
        <div
          className="h-px w-full transition-colors duration-500"
          style={{ backgroundColor: accentLine }}
        />
      </div>

      {/* ── How It Works (inside warm zone) ── */}
      <div className="py-32 px-6 relative z-10">
        <div className="container max-w-5xl">
          <Animated animation="fade-up">
            <div className="text-center mb-20">
              <span
                className="text-[11px] tracking-[0.3em] uppercase font-medium transition-colors duration-500"
                style={{ color: mutedColor }}
              >
                Process
              </span>
              <h2
                className="mt-4 text-4xl md:text-5xl font-bold tracking-tighter transition-colors duration-500"
                style={{ color: textColor }}
              >
                How it works
              </h2>
            </div>
          </Animated>

          <div className="grid md:grid-cols-3 gap-8">
            {processSteps.map((step, i) => (
              <Animated key={i} animation="fade-up" delay={i * 0.15}>
                <div className="text-center group">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-500 group-hover:scale-110"
                    style={{
                      backgroundColor: iconBg,
                      border: `1px solid ${iconBorder}`,
                    }}
                  >
                    <step.icon
                      className="w-6 h-6 transition-colors duration-500"
                      style={{ color: mutedColor }}
                      strokeWidth={1.5}
                    />
                  </div>
                  <span
                    className="text-xs font-mono transition-colors duration-500"
                    style={{ color: mutedColor }}
                  >
                    {step.number}
                  </span>
                  <h3
                    className="mt-2 text-lg font-semibold tracking-tight transition-colors duration-500"
                    style={{ color: textColor }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed max-w-xs mx-auto transition-colors duration-500"
                    style={{ color: mutedColor }}
                  >
                    {step.description}
                  </p>
                </div>
              </Animated>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
