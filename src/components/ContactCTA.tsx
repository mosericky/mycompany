import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

const ContactCTA = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e:React.FormEvent) => {
    e.preventDefault();

    try{
      await emailjs.send(
        "service_exix12k",
        "template_dk0kcan",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "S8B-7OIS6lEdEWx2Y",
      );

      toast({
        title: "Message Sent successfully!",
        description: "Thank you for reaching out. We'll get back to you soon.",
      });

      setFormData({ name: "", email: "", message: "" });

    } catch (error) {
      toast({
        title: "Failed to send message",
        description: "Something went wrong. Please try again later."
      });
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28 bg-hero text-hero-foreground">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-4 block">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Build Your Dream Website?
            </h2>
            <p className="text-lg text-hero-foreground/70 mb-10 leading-relaxed">
              Tell us about your project and we'll provide a free consultation with a detailed 
              quote. No obligations, no hidden costs.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-hero-foreground/60">Email Us</p>
                  <p className="font-medium">atekasworld@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-hero-foreground/60">Call / WhatsApp</p>
                  <p className="font-medium">0791473580</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-hero-foreground/60">Location</p>
                  <p className="font-medium">Nairobi, Kenya</p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-hero-foreground/5 border border-hero-foreground/10 rounded-2xl p-6 sm:p-8 space-y-5 backdrop-blur-sm"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-hero-foreground/80 mb-2">Your Name</label>
              <input id="name" type="text" required value={formData.name} onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))} className="w-full px-4 py-3 rounded-lg bg-hero-foreground/10 border border-hero-foreground/15 text-hero-foreground placeholder:text-hero-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-hero-foreground/80 mb-2">Email Address</label>
              <input id="email" type="email" required value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} className="w-full px-4 py-3 rounded-lg bg-hero-foreground/10 border border-hero-foreground/15 text-hero-foreground placeholder:text-hero-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-hero-foreground/80 mb-2">Tell Us About Your Project</label>
              <textarea id="message" required rows={4} value={formData.message} onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))} className="w-full px-4 py-3 rounded-lg bg-hero-foreground/10 border border-hero-foreground/15 text-hero-foreground placeholder:text-hero-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none" />
            </div>
            <button type="submit" className="w-full bg-primary text-hero-foreground hover:bg-primary/90 py-3 px-4 rounded-lg font-medium transition-colors">
            send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
