import { useState } from "react";
import { Phone } from "lucide-react";
import AnimatedSection from "../AnimatedSection";

const AppointmentCTA = () => {
  const [form, setForm] = useState({ name: "", phone: "", petType: "", service: "", date: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi, I'd like to book an appointment.\nName: ${form.name}\nPhone: ${form.phone}\nPet: ${form.petType}\nService: ${form.service}\nDate: ${form.date}`;
    window.open(`https://wa.me/97126225506?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section className="py-24" style={{ background: "#0A0A0A" }}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-3">
              Book an Appointment
            </p>
            <h2 className="text-display font-heading font-bold mb-6" style={{ color: "#F5F0E8" }}>
              Your Pet's Health <em className="not-italic font-heading italic" style={{ color: "#C8762A" }}>Starts Here</em>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Schedule a visit with our experienced veterinarians. We offer flexible hours
              Monday through Friday, 9:00 AM to 10:00 PM. Walk-ins welcome for emergencies.
            </p>
            <div className="flex flex-col gap-4 mb-8">
              {["Same-day appointments available", "Emergency walk-ins accepted", "WhatsApp booking available"].map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: "#10B981" }} />
                  <span className="text-sm text-white">{t}</span>
                </div>
              ))}
            </div>
            <a href="tel:+97126225506" className="inline-flex items-center gap-2 text-primary font-semibold">
              <Phone className="w-5 h-5" /> +971 2 622 5506
            </a>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <input
                  type="text" placeholder="Your Name" required maxLength={100}
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <input
                  type="tel" placeholder="Phone Number" required maxLength={20}
                  value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <select required value={form.petType} onChange={(e) => setForm({ ...form, petType: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option value="">Pet Type</option>
                  <option value="Cat">Cat</option>
                  <option value="Dog">Dog</option>
                  <option value="Bird">Bird</option>
                  <option value="Other">Other</option>
                </select>
                <select required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option value="">Select Service</option>
                  <option value="Vaccination">Vaccination</option>
                  <option value="Dentistry">Dentistry</option>
                  <option value="Surgery">Surgery</option>
                  <option value="Ultrasound">Ultrasound</option>
                  <option value="Emergency">Emergency</option>
                  <option value="Check-up">General Check-up</option>
                  <option value="Spay/Neuter">Spay & Neuter</option>
                </select>
              </div>
              <input
                type="date" required value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <button
                type="submit"
                className="w-full gradient-brand text-primary-foreground py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                style={{ boxShadow: "var(--shadow-brand)" }}
              >
                📱 Book via WhatsApp
              </button>
              <p className="text-center text-xs text-muted-foreground mt-3">
                or <a href="tel:+97126225506" className="text-primary hover:underline">Call Us Directly</a>
              </p>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AppointmentCTA;
