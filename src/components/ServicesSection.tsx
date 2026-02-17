import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const packages = [
  {
    name: "Starter",
    price: "KES 15,000",
    priceRange: "- 30,000",
    description: "Perfect for small businesses needing a clean, simple online presence.",
    features: [
      "Single-page landing website",
      "Mobile responsive design",
      "Contact form integration",
      "Basic SEO setup",
      "Social media links",
      "1 round of revisions",
    ],
    popular: false,
  },
  {
    name: "Business (Most Popular)",
    price: "KES 35,000",
    priceRange: "- 75,000",
    description: "Ideal for growing businesses that need a multi-page professional website.",
    features: [
      "Up to 7 custom pages",
      "Content management system",
      "Advanced responsive design",
      "Google Analytics integration",
      "Blog functionality",
      "WhatsApp chat integration",
      "3 rounds of revisions",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "KES 80,000",
    priceRange: "- 200,000",
    description: "For businesses that need advanced features and custom functionality.",
    features: [
      "Unlimited custom pages",
      "E-commerce functionality",
      "Payment integration (M-Pesa, cards)",
      "User authentication system",
      "Admin dashboard",
      "Custom animations & interactions",
      "Priority support for 3 months",
      "Unlimited revisions",
    ],
    popular: false,
  },
  {
    name: "Enterprise",
    price: "KES 250,000",
    priceRange: "+",
    description: "Complex web applications and systems tailored to your exact requirements.",
    features: [
      "Full-stack web application",
      "API development & integration",
      "Database design & management",
      "Advanced security features",
      "Automated workflows",
      "Third-party integrations",
      "Dedicated project manager",
      "12 months of support",
    ],
    popular: false,
  },
];

const ServicesSection = () => {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-4 block">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Website Packages for Every Budget
          </h2>
          <p className="text-lg text-muted-foreground">
            Transparent pricing in Kenyan Shillings. Choose the package that matches your needs —
            pricing depends on the complexity and features you want.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className="card-hover rounded-2xl p-6 sm:p-8 flex flex-col bg-card text-card-foreground border border-border"
            >

              <h3 className="font-heading text-xl font-bold mb-2">{pkg.name}</h3>
              <div className="mb-4">
                <span className="text-2xl sm:text-3xl font-bold">{pkg.price}</span>
                <span className="text-sm text-muted-foreground">
                  {pkg.priceRange}
                </span>
              </div>
              <p className="text-sm mb-6 text-muted-foreground">
                {pkg.description}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant="hero"
                className="w-full rounded-full"
                onClick={scrollToContact}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
