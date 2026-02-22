import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const generalPrices = [
  { service: "Consultation & Vet Check Up", price: "100 AED" },
  { service: "Microchipping & Registration", price: "200 AED" },
  { service: "General Blood Tests", price: "200 AED" },
  { service: "Comprehensive Blood Tests", price: "350–500 AED" },
  { service: "Internal Deworming", price: "50–100 AED" },
  { service: "Flea & Tick Prevention", price: "80–150 AED" },
  { service: "X-Ray", price: "250–400 AED" },
  { service: "Ultrasound", price: "300–500 AED" },
  { service: "Ear Cleaning", price: "100 AED" },
  { service: "Nail Trimming", price: "50 AED" },
  { service: "Skin Scraping", price: "150 AED" },
  { service: "Urinalysis", price: "150 AED" },
];

const catPrices = [
  { service: "Cat Vaccination", price: "200 AED" },
  { service: "Spay (Female Cat)", price: "800 AED" },
  { service: "Neuter (Male Cat)", price: "500 AED" },
  { service: "Dental Cleaning (Cat)", price: "800 AED" },
  { service: "Cat Grooming", price: "150–200 AED" },
];

const dogPrices = [
  { service: "Dog Vaccination", price: "150–200 AED" },
  { service: "Spay (Female Dog)", price: "1,200–1,800 AED" },
  { service: "Neuter (Male Dog)", price: "800–1,200 AED" },
  { service: "Dental Cleaning (Dog)", price: "1,000–1,500 AED" },
  { service: "Dog Grooming", price: "150–300 AED" },
];

const packages = [
  {
    name: "Kitten Package",
    price: "250",
    items: ["Physical Exam", "Core Vaccination", "Flea/Tick Control", "Deworming"],
    highlight: false,
  },
  {
    name: "Kitten Package Plus",
    price: "250",
    items: ["Physical Exam", "Booster Vaccination", "Flea/Tick Control", "Deworming"],
    highlight: true,
  },
  {
    name: "Puppy Package",
    price: "250",
    items: ["Physical Exam", "Core Vaccination", "Flea/Tick Prevention", "Deworming"],
    highlight: false,
  },
];

interface PriceTableProps {
  title: string;
  data: { service: string; price: string }[];
}

const PriceTable = ({ title, data }: PriceTableProps) => (
  <AnimatedSection className="mb-16">
    <h3 className="text-title font-heading font-bold text-foreground mb-6">{title}</h3>
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      {data.map((row, i) => (
        <div
          key={row.service}
          className={`flex items-center justify-between px-6 py-4 ${
            i !== data.length - 1 ? "border-b border-border" : ""
          }`}
        >
          <span className="text-sm text-foreground">{row.service}</span>
          <span className="text-sm font-semibold text-primary whitespace-nowrap ml-4">{row.price}</span>
        </div>
      ))}
    </div>
  </AnimatedSection>
);

const Prices = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-dark py-24">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-3">Transparent Pricing</p>
            <h1 className="text-4xl md:text-display font-heading font-bold text-secondary-foreground mb-4">
              Affordable Vet Services in Abu Dhabi
            </h1>
            <p className="text-secondary-foreground/60 max-w-2xl mx-auto">
              We believe quality veterinary care shouldn't come at excessive prices. 
              Here's our transparent pricing guide.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Price Tables */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <PriceTable title="General Services" data={generalPrices} />
          <PriceTable title="Cat Services" data={catPrices} />
          <PriceTable title="Dog Services" data={dogPrices} />

          {/* Packages */}
          <AnimatedSection>
            <h3 className="text-title font-heading font-bold text-foreground mb-8 text-center">Packages</h3>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <AnimatedSection key={pkg.name} delay={i * 0.1}>
                <div
                  className={`rounded-2xl p-8 text-center border ${
                    pkg.highlight
                      ? "border-primary bg-primary/5 shadow-lg"
                      : "border-border bg-card"
                  }`}
                  style={pkg.highlight ? { boxShadow: "var(--shadow-brand)" } : {}}
                >
                  <h4 className="font-heading text-lg font-semibold text-foreground mb-2">{pkg.name}</h4>
                  <p className="text-3xl font-bold text-primary mb-6">
                    {pkg.price} <span className="text-sm font-normal text-muted-foreground">AED</span>
                  </p>
                  <div className="space-y-3 mb-8">
                    {pkg.items.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                        <Check className="w-4 h-4 text-primary shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className={`block py-3 rounded-lg font-semibold text-sm transition-opacity ${
                      pkg.highlight
                        ? "gradient-brand text-primary-foreground hover:opacity-90"
                        : "border border-primary text-primary hover:bg-primary/10"
                    }`}
                  >
                    Book Now
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-12">
            <p className="text-sm text-muted-foreground text-center">
              * Prices are approximate and may vary. Please contact us for exact pricing.
            </p>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Prices;
