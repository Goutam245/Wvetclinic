import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import AnimatedSection from "../AnimatedSection";
// Real clinic photo used via direct URL in the img tag below

const stats = [
  { label: "Google Rating", value: 4.7, suffix: "/5.0", icon: "★" },
  { label: "Happy Reviews", value: 378, suffix: "+", icon: "📋" },
  { label: "Pets Treated", value: 1000, suffix: "+", icon: "🐾" },
  { label: "Years of Service", value: 10, suffix: "+", icon: "📅" },
];

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(current * 10) / 10);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="text-2xl font-bold text-primary tabular-nums">
      {Number.isInteger(value) ? Math.floor(display) : display.toFixed(1)}
      {suffix}
    </span>
  );
};

const AboutPreview = () => {
  return (
    <section className="py-24" style={{ background: "#000000" }}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image with gold frame */}
          <AnimatedSection>
            <div
              className="relative rounded-[20px] overflow-hidden aspect-[4/3]"
              style={{
                boxShadow: "0 0 0 3px #C8762A, 0 25px 60px rgba(0,0,0,0.5)",
              }}
            >
              <img
                src="https://wvetclinic.com/wp-content/uploads/2023/02/aboutus.jpg"
                alt="Welfare Veterinary Clinic exterior in Abu Dhabi"
                className="w-full h-full object-cover transition-transform duration-[400ms] ease-in-out hover:scale-[1.02]"
                style={{ filter: "brightness(1.05) contrast(1.02) saturate(1.1)" }}
                loading="lazy"
              />
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.15}>
            <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-3">
              About Welfare
            </p>
            <h2 className="text-display font-heading font-bold mb-6" style={{ color: "#F5F0E8" }}>
              Abu Dhabi's Most Caring Veterinary Team
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Are you unsure which veterinary clinics in Abu Dhabi will give your furry friends the love
              and respect they deserve? Come to Welfare Veterinary Clinic — our veterinarians have been
              helping animals live long, healthy and happy lives for over a decade.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our experts have the experience and training to deal with your pets. What's more, our
              animal clinic offers a vast selection of services including vaccination, dental care,
              flea control, spaying and neutering, surgical care, and microchipping.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We truly believe that the care and respect your pet needs shouldn't come at excessive
              prices. We therefore make it our priority to offer total vet services at a fair,
              affordable price.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((s) => (
                <div key={s.label} className="glass-card rounded-xl p-4 text-center">
                  <span className="text-xl mb-1 block">{s.icon}</span>
                  <Counter value={s.value} suffix={s.suffix} />
                  <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
            >
              Learn More About Us <span>→</span>
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
