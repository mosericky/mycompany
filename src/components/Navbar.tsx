import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-nav shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        <button onClick={() => scrollTo("#home")} className="flex items-center gap-2">
          <img src={logo} alt="Atekas World" className="w-10 h-10 rounded-full object-cover" />
          <span className="font-heading text-xl font-bold text-hero-foreground">
            Atekas <span className="text-primary">World</span>
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => scrollTo(item.href)}
                className="text-sm font-medium text-hero-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <Button
          variant="hero"
          size="sm"
          className="hidden md:inline-flex rounded-full px-6"
          onClick={() => scrollTo("#contact")}
        >
          Get a Quote
        </Button>

        <button
          className="md:hidden text-hero-foreground"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMobileOpen && (
        <div className="md:hidden glass-nav overflow-hidden">
          <ul className="flex flex-col gap-2 px-6 pb-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => scrollTo(item.href)}
                  className="block w-full text-left py-3 text-hero-foreground/80 hover:text-primary transition-colors font-medium"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li>
              <Button
                variant="hero"
                className="w-full rounded-full mt-2"
                onClick={() => scrollTo("#contact")}
              >
                Get a Quote
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
