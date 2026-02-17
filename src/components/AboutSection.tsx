import { Code2, Users, Award, Clock, Icon, Car } from "lucide-react";
import { i } from "node_modules/vite/dist/node/chunks/moduleRunnerTransport";

const stats = [
  { icon: Code2, value: "120+", label: "Projects Delivered" },
  { icon: Users, value: "85+", label: "Happy Clients" },
  { icon: Award, value: "5+", label: "Years Experience" },
  { icon: Clock, value: "99%", label: "On-Time Delivery" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-4 block">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Building Digital Solutions That Matter
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            At Atekas World, we are a passionate team of developers and designers based in Kenya, 
            dedicated to helping businesses establish a powerful online presence. We combine 
            creativity with technical expertise to deliver websites that not only look great 
            but also perform exceptionally.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-border"
            >
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" strokeWidth={1.5} />
              <span className="font-heading text-4xl sm:text-5xl font-bold text-primary">
                {stat.value}
              </span>
              <p className="text-sm text-muted-foreground mt-2 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
