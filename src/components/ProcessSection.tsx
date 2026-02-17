import { MessageSquare, PenTool, Code2, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Consultation",
    description: "We discuss your goals, target audience, and desired features. You get a free quote with no obligations.",
    duration: "Day 1–2",
  },
  {
    icon: PenTool,
    title: "Design",
    description: "We create mockups and wireframes tailored to your brand. You review and approve before we proceed.",
    duration: "Week 1",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Our developers bring the design to life with clean, modern code. You receive progress updates throughout.",
    duration: "Week 2–3",
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    description: "We deploy your site, run final tests, and hand over everything. Ongoing support keeps it running smoothly.",
    duration: "Week 4",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="py-20 sm:py-28 bg-section-alt">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-4 block">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            From Idea to Launch in 4 Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground">
            A transparent, collaborative process that keeps you in the loop every step of the way.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {steps.map((step) => (
              <div key={step.title} className="relative flex gap-6 sm:gap-8">
                <div className="relative z-10 flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <step.icon className="w-5 h-5 sm:w-7 sm:h-7 text-primary-foreground" strokeWidth={1.5} />
                </div>
                <div className="pt-1 sm:pt-3">
                  <span className="text-xs font-semibold tracking-wider uppercase text-primary">
                    {step.duration}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-foreground mt-1 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
