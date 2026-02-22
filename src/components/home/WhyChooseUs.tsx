import { DollarSign, Users, Cpu, Heart } from "lucide-react";
import AnimatedSection from "../AnimatedSection";

const features = [
  {
    icon: DollarSign,
    title: "Affordable Prices",
    desc: "Quality vet care at fair, transparent prices. No hidden fees.",
  },
  {
    icon: Users,
    title: "Expert Team",
    desc: "Experienced veterinarians and technicians dedicated to your pet's wellbeing.",
  },
  {
    icon: Cpu,
    title: "Modern Equipment",
    desc: "State-of-the-art diagnostic and surgical equipment for precise care.",
  },
  {
    icon: Heart,
    title: "Compassionate Care",
    desc: "We treat every pet like family with gentle, stress-free handling.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "#111111" }}>
      {/* Subtle geometric pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "radial-gradient(circle at 25% 25%, hsl(30 66% 47%) 1px, transparent 1px), radial-gradient(circle at 75% 75%, hsl(30 66% 47%) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <AnimatedSection>
          <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-3 text-center">
            Why Welfare
          </p>
          <h2 className="text-display font-heading font-bold text-center mb-16" style={{ color: "#F5F0E8" }}>
            Why Choose <em className="not-italic font-heading italic" style={{ color: "#C8762A" }}>Us</em>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <AnimatedSection key={f.title} delay={i * 0.1}>
              <div className="glass-card rounded-2xl p-8 text-center group hover:border-primary/30 transition-all gold-glow">
                <div className="w-20 h-20 rounded-2xl gradient-brand flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <f.icon className="w-9 h-9 text-primary-foreground" />
                </div>
                <h3 className="font-subhead text-lg font-semibold text-white mb-3">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#9CA3AF" }}>{f.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
