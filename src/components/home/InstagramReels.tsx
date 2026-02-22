import { Instagram } from "lucide-react";
import AnimatedSection from "../AnimatedSection";

const reelIds = [
  "C_example1",
  "C_example2",
  "C_example3",
  "C_example4",
  "C_example5",
  "C_example6",
];

const InstagramReels = () => {
  return (
    <section className="py-24" style={{ background: "#0D0D0D" }}>
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-3">
            Follow Our Journey
          </p>
          <h2 className="text-display font-heading font-bold inline-flex items-center gap-3" style={{ color: "#F5F0E8" }}>
            See Us in Action
            <Instagram className="w-8 h-8 text-primary" />
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {reelIds.map((_, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <a
                href="https://www.instagram.com/welfareveterinaryclinic/"
                target="_blank"
                rel="noopener noreferrer"
                className="block aspect-[9/16] rounded-xl overflow-hidden relative group gold-glow transition-all"
                style={{ background: "#1A1A1A" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Instagram className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-xs" style={{ color: "#9CA3AF" }}>View on Instagram</p>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-xl border border-white/10 group-hover:border-primary/40 transition-colors" />
              </a>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center">
          <a
            href="https://www.instagram.com/welfareveterinaryclinic/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-white transition-opacity hover:opacity-90"
            style={{
              background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
            }}
          >
            <Instagram className="w-5 h-5" />
            Follow @welfareveterinaryclinic
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default InstagramReels;
