import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { preventiveServices, hospitalServices } from "@/data/services";
import { MessageCircle } from "lucide-react";

const ServiceCard = ({ slug, title, image, shortDesc, delay }: { slug: string; title: string; image: string; shortDesc: string; delay: number }) => (
  <AnimatedSection delay={delay}>
    <Link
      to={`/services/${slug}`}
      className="group block rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.03]"
      style={{ border: "1px solid rgba(200,118,42,0.1)", background: "#111111" }}
    >
      <div className="relative h-[260px] overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)" }} />
      </div>
      <div className="p-6">
        <h3 className="font-heading text-lg font-semibold mb-2 group-hover:text-primary transition-colors" style={{ color: "#F5F0E8" }}>
          {title}
        </h3>
        <p className="text-sm leading-relaxed mb-3" style={{ color: "#9CA3AF" }}>{shortDesc}</p>
        <span className="text-primary text-sm font-medium group-hover:translate-x-1 transition-transform inline-block">
          Learn More →
        </span>
      </div>
    </Link>
  </AnimatedSection>
);

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[400px] flex items-center overflow-hidden" style={{ background: "#000" }}>
        <div className="absolute inset-0 opacity-30">
          <img src={preventiveServices[0].image} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.7)" }} />
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-sm font-medium tracking-[0.2em] uppercase mb-3" style={{ color: "#C8762A" }}>What We Offer</p>
            <h1 className="font-heading font-bold mb-4" style={{ fontSize: "clamp(36px, 5vw, 64px)", color: "#F5F0E8", textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}>
              Our Comprehensive <em className="not-italic" style={{ color: "#C8762A", fontStyle: "italic" }}>Services</em>
            </h1>
            <p className="max-w-xl mx-auto" style={{ color: "#9CA3AF" }}>
              From preventive care to emergency surgery, we provide expert veterinary services for your beloved pets with compassion and cutting-edge technology.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Preventive Care */}
      <section id="preventive" className="py-20 scroll-mt-24" style={{ background: "#080808" }}>
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection>
            <p className="text-sm font-medium tracking-[0.2em] uppercase mb-2" style={{ color: "#C8762A" }}>🐱 Category</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12" style={{ color: "#F5F0E8" }}>
              <span style={{ color: "#C8762A", fontStyle: "italic" }}>Preventive</span> Care
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {preventiveServices.map((s, i) => (
              <ServiceCard key={s.slug} slug={s.slug} title={s.title} image={s.image} shortDesc={s.shortDesc} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* Gold divider */}
      <div className="h-px" style={{ background: "linear-gradient(to right, transparent, #C8762A, transparent)" }} />

      {/* Animal Hospital */}
      <section id="hospital" className="py-20 scroll-mt-24" style={{ background: "#0A0A0A" }}>
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection>
            <p className="text-sm font-medium tracking-[0.2em] uppercase mb-2" style={{ color: "#C8762A" }}>🏥 Category</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12" style={{ color: "#F5F0E8" }}>
              <span style={{ color: "#C8762A", fontStyle: "italic" }}>Animal</span> Hospital
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hospitalServices.map((s, i) => (
              <ServiceCard key={s.slug} slug={s.slug} title={s.title} image={s.image} shortDesc={s.shortDesc} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* Gold divider */}
      <div className="h-px" style={{ background: "linear-gradient(to right, transparent, #C8762A, transparent)" }} />

      {/* CTA */}
      <section className="py-16 text-center" style={{ background: "#080808" }}>
        <AnimatedSection>
          <h2 className="font-heading text-3xl font-bold mb-4" style={{ color: "#F5F0E8" }}>
            Ready to <span style={{ color: "#C8762A", fontStyle: "italic" }}>Book</span>?
          </h2>
          <p className="mb-8" style={{ color: "#9CA3AF" }}>Schedule an appointment today for your pet's health.</p>
          <a
            href="https://wa.me/97126225506?text=Hello%20Welfare%20Veterinary%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-transform"
            style={{
              background: "linear-gradient(135deg, #C8762A 0%, #E8943A 100%)",
              color: "#000",
              boxShadow: "0 4px 20px rgba(200,118,42,0.3)",
            }}
          >
            <MessageCircle className="w-5 h-5" />
            Book Any Service via WhatsApp
          </a>
        </AnimatedSection>
      </section>
    </Layout>
  );
};

export default Services;
