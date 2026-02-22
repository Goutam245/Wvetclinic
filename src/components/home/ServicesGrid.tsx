import { Link } from "react-router-dom";
import { useState } from "react";
import AnimatedSection from "../AnimatedSection";
import { services as allServices } from "@/data/services";

const ServicesGrid = () => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? allServices : allServices.slice(0, 6);

  const getSpan = (i: number) => {
    if (i === 3 || i === 8) return "md:col-span-2";
    return "";
  };

  return (
    <section className="py-24" style={{ background: "#080808" }}>
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-3 text-center">
            What We Offer
          </p>
          <h2 className="text-display font-heading font-bold text-center mb-4" style={{ color: "#F5F0E8" }}>
            Our <em className="not-italic font-heading italic" style={{ color: "#C8762A" }}>Services</em>
          </h2>
          <p className="text-center max-w-xl mx-auto mb-16" style={{ color: "#9CA3AF" }}>
            From preventive care to emergency treatments, we provide comprehensive veterinary services for your beloved pets.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visible.map((service, i) => (
            <AnimatedSection key={service.slug} delay={i * 0.08} className={getSpan(i)}>
              <Link
                to={`/services/${service.slug}`}
                className="group block relative rounded-2xl overflow-hidden aspect-[4/3] transition-all duration-500 hover:scale-[1.03]"
                style={{ border: "1px solid rgba(200,118,42,0.1)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(200,118,42,0.4)";
                  e.currentTarget.style.boxShadow = "0 0 30px rgba(200,118,42,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(200,118,42,0.1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, hsla(0,0%,0%,0.85) 0%, hsla(0,0%,0%,0.2) 50%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-subhead text-lg font-semibold text-white mb-1">{service.title}</h3>
                  <p className="text-sm text-white/60">{service.shortDesc.slice(0, 60)}</p>
                  <span className="text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity mt-2 inline-block">
                    Learn More →
                  </span>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          {!showAll ? (
            <button
              onClick={() => setShowAll(true)}
              className="inline-block border border-primary text-primary px-8 py-3.5 rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              View All Services
            </button>
          ) : (
            <Link
              to="/services"
              className="inline-block gradient-brand text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              style={{ boxShadow: "var(--shadow-brand)" }}
            >
              Explore Full Details
            </Link>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ServicesGrid;
