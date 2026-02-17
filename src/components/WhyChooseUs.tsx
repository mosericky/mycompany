import { Palette, Zap, ShieldCheck, Headphones, Smartphone, TrendingUp } from "lucide-react";

const features = [
  { icon: Palette, title: "Unique Designs", description: "Every project is custom-designed from scratch — no templates, no generic looks." },
  { icon: Zap, title: "Fast Turnaround", description: "We deliver quality work on time, with most projects completed within 2-4 weeks." },
  { icon: Smartphone, title: "Mobile-First", description: "All our websites are built mobile-first, ensuring a great experience on every device." },
  { icon: ShieldCheck, title: "Secure & Reliable", description: "We follow best security practices and use reliable hosting to keep your site safe." },
  { icon: Headphones, title: "Dedicated Support", description: "Get ongoing support and maintenance to keep your website running smoothly." },
  { icon: TrendingUp, title: "SEO Optimized", description: "Built-in search engine optimization to help your business get found online." },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-4 block">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            What Sets Atekas World Apart
          </h2>
          <p className="text-lg text-muted-foreground">
            We don't just build websites — we craft digital experiences that help your business grow.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card-hover group p-6 sm:p-8 rounded-2xl border border-border bg-card hover:border-primary/30"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
