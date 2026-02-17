import { Quote } from "lucide-react";

import portfolioRestaurant from "@/assets/portfolio-restaurant.jpg";
import portfolioEcommerce from "@/assets/portfolio-ecommerce.jpg";
import portfolioRealestate from "@/assets/portfolio-realestate.jpg";
import portfolioFitness from "@/assets/portfolio-fitness.jpg";

const projects = [
  {
    image: portfolioRestaurant,
    title: "Savannah Bites",
    category: "Restaurant Website",
    description: "A dark, elegant restaurant website with online menu and table reservations.",
  },
  {
    image: portfolioEcommerce,
    title: "UrbanThread",
    category: "E-Commerce Store",
    description: "Full-featured fashion e-commerce platform with M-Pesa payment integration.",
  },
  {
    image: portfolioRealestate,
    title: "PrimeNest Realtors",
    category: "Real Estate Platform",
    description: "Property listing website with map search, filters, and agent profiles.",
  },
  {
    image: portfolioFitness,
    title: "FitZone Gym",
    category: "Fitness & Wellness",
    description: "Bold gym website with membership plans, class schedules, and trainer bios.",
  },
];

const testimonials = [
  {
    name: "Grace Wanjiku",
    role: "Owner, Savannah Bites",
    quote: "Atekas World transformed our online presence completely. Our reservations increased by 60% within the first month of launching the new site.",
  },
  {
    name: "James Ochieng",
    role: "CEO, PrimeNest Realtors",
    quote: "Professional, creative, and incredibly responsive. They delivered our property platform ahead of schedule and within budget.",
  },
  {
    name: "Amina Hassan",
    role: "Founder, UrbanThread",
    quote: "The e-commerce site they built handles thousands of orders seamlessly. Best investment we've made for our business.",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-section-alt">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-4 block">
            Our Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Projects We're Proud Of
          </h2>
          <p className="text-lg text-muted-foreground">
            A selection of websites and web applications we've built for clients across Kenya.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-20">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-2xl overflow-hidden border border-border bg-card card-hover"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold tracking-wider uppercase text-primary">
                  {project.category}
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground mt-2 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-card border border-border rounded-2xl p-6 sm:p-8 relative"
            >
              <Quote className="w-8 h-8 text-primary/20 absolute top-6 right-6" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>
              <div>
                <p className="font-heading font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
