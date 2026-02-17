import { Button } from "@/components/ui/button";
import heroDev from "@/assets/hero-dev.jpg";

const HeroSection = () => {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative h-screen min-h-[600px] overflow-hidden bg-hero">
      <div className="absolute inset-0">
        <img src={heroDev} alt="Atekas World — Custom Web Development" className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-primary mb-6">
            Welcome to Ateka's World
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-hero-foreground mb-6 leading-tight">
            We Build Websites That{" "}
            <span className="text-gradient">Grow Your Business</span>
          </h1>
          <p className="text-lg sm:text-xl text-hero-foreground/75 mb-10 max-w-2xl mx-auto leading-relaxed">
            Transform your vision into reality with tailored web solutions
            designed for your unique business needs — at prices that work for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="rounded-full px-8 text-base" onClick={scrollToContact}>
              Get a Free Quote →
            </Button>
            <Button
              variant="outline-hero"
              size="lg"
              className="rounded-full px-8 text-base"
              onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Pricing
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
