import { useState } from "react";
import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nMessage: ${form.message}`;
    window.open(`https://wa.me/97126225506?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="section-dark py-24">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-3">Get in Touch</p>
            <h1 className="text-4xl md:text-display font-heading font-bold text-secondary-foreground">Contact Us</h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info + Map */}
            <div>
              <AnimatedSection>
                <h2 className="text-title font-heading font-bold text-foreground mb-8">Visit Our Clinic</h2>
              </AnimatedSection>

              <div className="space-y-6 mb-10">
                {[
                  { icon: MapPin, label: "Address", value: "Muroor Rd, Al Nahyan, Zone 1, Abu Dhabi, UAE", href: "https://maps.google.com/?q=Welfare+Veterinary+Clinic+Abu+Dhabi" },
                  { icon: Phone, label: "Phone", value: "+971 2 622 5506", href: "tel:+97126225506" },
                  { icon: Mail, label: "Email", value: "contact@wvetclinic.com", href: "mailto:contact@wvetclinic.com" },
                  { icon: Clock, label: "Hours", value: "Mon – Fri / 9:00 – 22:00", href: null },
                ].map((item, i) => (
                  <AnimatedSection key={item.label} delay={i * 0.08}>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg gradient-brand flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-sm text-foreground hover:text-primary transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm text-foreground">{item.value}</p>
                        )}
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              <AnimatedSection delay={0.3}>
                <div className="rounded-[20px] overflow-hidden mb-6" style={{ boxShadow: "0 0 0 3px #C8762A, 0 25px 60px rgba(0,0,0,0.6)" }}>
                  <img
                    src="https://wvetclinic.com/wp-content/uploads/2023/02/aboutus.jpg"
                    alt="Welfare Veterinary Clinic exterior"
                    className="w-full h-[250px] object-cover transition-transform duration-[400ms] ease-in-out hover:scale-[1.02]"
                    style={{ filter: "brightness(1.05) contrast(1.02) saturate(1.1)" }}
                    loading="lazy"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-border h-[300px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3632.106!2d54.3666!3d24.4700!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e665c7c0f1d1f%3A0x1234567890abcdef!2sWelfare%20Veterinary%20Clinic!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Welfare Veterinary Clinic Location"
                  />
                </div>
              </AnimatedSection>
            </div>

            {/* Form */}
            <AnimatedSection delay={0.2}>
              <h2 className="text-title font-heading font-bold text-foreground mb-8">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-lg bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-lg bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  required
                  maxLength={20}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-lg bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <textarea
                  placeholder="Your Message *"
                  required
                  maxLength={1000}
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-lg bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
                <button
                  type="submit"
                  className="w-full gradient-brand text-primary-foreground py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  style={{ boxShadow: "var(--shadow-brand)" }}
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
