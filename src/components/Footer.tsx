import { Facebook, Instagram, MessageCircle, Linkedin, Github, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Atekas World" className="w-10 h-10 rounded-full object-cover" />
              <span className="font-heading text-lg font-bold">
                Ateka's company
              </span>
            </div>
            <p className="text-sm text-background/60 leading-relaxed max-w-xs">
              Building exceptional websites and web applications for businesses across Kenya and beyond.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="https://wa.me/254791473580" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors">
                <MessageCircle size={18} />
              </a>
              <a href="https://www.facebook.com/derick.mose.90" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="https://www.instagram.com/atekas_world/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors">
                <Github size={18} />
              </a>
              <a href="https://www.youtube.com/@atekasworld" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider text-background/80">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["Home", "About", "Services", "Portfolio", "Contact"].map((item) => (
                <li key={item}>
                  <button onClick={() => scrollTo(`#${item.toLowerCase()}`)} className="text-sm text-background/60 hover:text-primary transition-colors">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider text-background/80">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-background/60">
              <li>Web Development</li>
              <li>Web Design</li>
              <li>E-Commerce</li>
              <li>SEO Optimization</li>
              <li>Maintenance & Support</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider text-background/80">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-background/60">
              <li>atekasworld@gmail.com</li>
              <li>0791473 580 | 0797558913 </li>
              <li>Nairobi, Kenya</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/50">
            © {currentYear } Ateka's World. All rights reserved™ .
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-background/50 hover:text-primary transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-xs text-background/50 hover:text-primary transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
