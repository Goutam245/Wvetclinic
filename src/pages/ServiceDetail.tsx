import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { services } from "@/data/services";
import { Phone, MessageCircle, Clock, ChevronRight } from "lucide-react";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-heading font-bold mb-4" style={{ color: "#F5F0E8" }}>Service Not Found</h1>
            <Link to="/services" className="text-primary hover:underline">← Back to Services</Link>
          </div>
        </div>
      </Layout>
    );
  }

  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-end overflow-hidden">
        <img src={service.heroImg} alt={service.title} className="absolute inset-0 w-full h-full object-cover" style={{ filter: "brightness(1.0) saturate(1.1)" }} />
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.55)" }} />
        <div className="relative z-10 container mx-auto px-4 lg:px-8 pb-12">
          <AnimatedSection>
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm mb-4" style={{ color: "#9CA3AF" }}>
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to="/services" className="hover:text-primary transition-colors">Our Services</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-primary">{service.title}</span>
            </nav>
            <h1
              className="font-heading font-bold mb-3"
              style={{ fontSize: "clamp(32px, 5vw, 52px)", color: "#F5F0E8", textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}
            >
              {service.title}
            </h1>
            <p className="text-lg" style={{ color: "#C8762A" }}>{service.heroDesc}</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ background: "#080808" }} className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left Content — 60% */}
            <div className="lg:col-span-3 space-y-10">
              <AnimatedSection>
                <h2 className="font-heading text-2xl font-bold mb-6" style={{ color: "#F5F0E8" }}>
                  What is <span style={{ color: "#C8762A", fontStyle: "italic" }}>{service.title}</span>?
                </h2>
                <div className="space-y-4">
                  {service.paragraphs.map((p, i) => (
                    <p key={i} className="leading-relaxed" style={{ color: "#9CA3AF" }}>{p}</p>
                  ))}
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <h3 className="font-heading text-xl font-bold mb-4" style={{ color: "#F5F0E8" }}>
                  Why Your Pet Needs It
                </h3>
                <ul className="space-y-3">
                  {service.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-3" style={{ color: "#9CA3AF" }}>
                      <span className="mt-0.5 text-primary font-bold">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <h3 className="font-heading text-xl font-bold mb-4" style={{ color: "#F5F0E8" }}>
                  What to Expect
                </h3>
                <ol className="space-y-3">
                  {service.steps.map((s, i) => (
                    <li key={i} className="flex items-start gap-3" style={{ color: "#9CA3AF" }}>
                      <span
                        className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold"
                        style={{ background: "rgba(200,118,42,0.15)", color: "#C8762A" }}
                      >
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{s}</span>
                    </li>
                  ))}
                </ol>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <h3 className="font-heading text-xl font-bold mb-3" style={{ color: "#F5F0E8" }}>
                  When to Book
                </h3>
                <p style={{ color: "#9CA3AF" }}>{service.whenToBook}</p>
              </AnimatedSection>
            </div>

            {/* Right Sticky Card — 40% */}
            <div className="lg:col-span-2">
              <AnimatedSection delay={0.15}>
                <div
                  className="sticky top-28 rounded-2xl p-8 space-y-6"
                  style={{
                    background: "#111111",
                    border: "1px solid rgba(200,118,42,0.2)",
                    boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
                  }}
                >
                  <div>
                    <p className="text-sm uppercase tracking-widest mb-1" style={{ color: "#C8762A" }}>Price</p>
                    <p className="text-2xl font-heading font-bold" style={{ color: "#F5F0E8" }}>{service.price}</p>
                  </div>

                  <div>
                    <p className="text-sm uppercase tracking-widest mb-1" style={{ color: "#C8762A" }}>Duration</p>
                    <p className="font-medium" style={{ color: "#F5F0E8" }}>{service.duration}</p>
                  </div>

                  <div className="pt-2 space-y-3">
                    <a
                      href={`https://wa.me/97126225506?text=Hello%20Welfare%20Veterinary%20Clinic%2C%20I%20would%20like%20to%20book%20${encodeURIComponent(service.title)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-transform hover:scale-105"
                      style={{
                        background: "linear-gradient(135deg, #C8762A 0%, #E8943A 100%)",
                        color: "#000",
                        boxShadow: "0 4px 20px rgba(200,118,42,0.3)",
                      }}
                    >
                      <MessageCircle className="w-5 h-5" />
                      Book This Service
                    </a>
                    <a
                      href="tel:+97126225506"
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-colors"
                      style={{ border: "1px solid rgba(200,118,42,0.4)", color: "#C8762A" }}
                    >
                      <Phone className="w-4 h-4" />
                      Call Us
                    </a>
                  </div>

                  <div className="flex items-center gap-2 pt-2" style={{ color: "#9CA3AF" }}>
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Mon – Fri: 9:00 AM – 10:00 PM</span>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Gold divider */}
      <div className="h-px" style={{ background: "linear-gradient(to right, transparent, #C8762A, transparent)" }} />

      {/* Related Services */}
      <section style={{ background: "#0A0A0A" }} className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection>
            <h2 className="font-heading text-2xl font-bold mb-10 text-center" style={{ color: "#F5F0E8" }}>
              Other <span style={{ color: "#C8762A", fontStyle: "italic" }}>Services</span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((s, i) => (
              <AnimatedSection key={s.slug} delay={i * 0.1}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group block rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.03]"
                  style={{ border: "1px solid rgba(200,118,42,0.1)" }}
                >
                  <div className="relative aspect-[4/3]">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)" }} />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="font-subhead text-lg font-semibold text-white mb-1">{s.title}</h3>
                      <p className="text-sm text-white/60">{s.shortDesc.slice(0, 80)}…</p>
                      <span className="text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity mt-2 inline-block">
                        Learn More →
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetail;
