import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import clinicImg from "@/assets/clinic-exterior.jpg";
import { CheckCircle } from "lucide-react";

const services = [
  "Vaccination — personalized advice and protection against deadly diseases like parvovirus and rabies",
  "Dental care — treatment for gingivitis, tooth decay, and oral inflammation",
  "Flea control — effective, safe, and easy-to-use pest treatments",
  "Spaying and neutering — stress-free procedures with general anaesthesia",
  "Surgical care — wide range of surgical options for patients",
  "Microchipping — permanent identification for your pet's safety",
];

const About = () => {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center overflow-hidden">
        <img src="https://wvetclinic.com/wp-content/uploads/2023/02/aboutus.jpg" alt="Welfare Veterinary Clinic exterior" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 container mx-auto px-4 lg:px-8">
          <AnimatedSection>
            <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-3">Our Story</p>
            <h1 className="text-4xl md:text-display font-heading font-bold text-secondary-foreground">About Us</h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <AnimatedSection>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Are you unsure which veterinary clinics in Abu Dhabi will give your furry friends the love 
              and respect they deserve? Come to <span className="text-primary font-semibold">Welfare Veterinary Clinic</span> in Abu Dhabi — 
              our veterinarians have been helping animals live long, healthy and happy lives for over a decade.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <h2 className="text-title font-heading font-bold text-foreground mb-6">
              Treatment from Caring Abu Dhabi Veterinarians
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our experts have the experience and training to deal with your pets. What's more, our animal 
              clinic offers a vast selection of services including:
            </p>
          </AnimatedSection>

          <div className="space-y-4 mb-12">
            {services.map((s, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-sm text-foreground leading-relaxed">{s}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <div className="bg-secondary rounded-2xl p-8">
              <h3 className="text-xl font-heading font-bold text-secondary-foreground mb-4">
                Come to Our Welfare Veterinary Clinic
              </h3>
              <p className="text-secondary-foreground/70 leading-relaxed mb-4">
                Pet owners love Welfare Veterinary Clinic in Abu Dhabi, not only for our extensive range of 
                treatments, but also for our convenient service. We're open Monday through Friday with extended 
                hours, have a diverse team of experienced staff, and offer care at fair, affordable prices.
              </p>
              <p className="text-secondary-foreground/70 leading-relaxed">
                We truly believe that the care and respect your pet needs shouldn't come at excessive prices. 
                For more information, call us at{" "}
                <a href="tel:+97126225506" className="text-primary font-medium hover:underline">
                  +971 2 622 5506
                </a>.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default About;
