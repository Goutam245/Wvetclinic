import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import AnimatedSection from "../AnimatedSection";
import heroImg from "@/assets/hero-vet.jpg";

const VideoStory = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="py-24" style={{ background: "#0D0D0D" }}>
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <p className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-3">
            Watch Our Story
          </p>
          <h2 className="text-display font-heading font-bold" style={{ color: "#F5F0E8" }}>
            See the Care We Provide
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="max-w-4xl mx-auto">
          <div
            className="relative rounded-2xl overflow-hidden aspect-video"
            style={{ boxShadow: "0 0 60px -15px hsl(30 66% 47% / 0.25)" }}
          >
            {!playing ? (
              <>
                <img
                  src={heroImg}
                  alt="Welfare Veterinary Clinic video thumbnail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPlaying(true)}
                    className="w-20 h-20 rounded-full gradient-brand flex items-center justify-center shadow-2xl"
                    style={{ boxShadow: "0 0 40px hsl(30 66% 47% / 0.5)" }}
                    aria-label="Play video"
                  >
                    <Play className="w-8 h-8 text-primary-foreground ml-1" />
                  </motion.button>
                </div>
              </>
            ) : (
              <iframe
                src="https://www.youtube.com/embed/jPia8J0hanc?autoplay=1&rel=0"
                className="w-full h-full border-none"
                allow="autoplay; encrypted-media"
                allowFullScreen
                title="Welfare Veterinary Clinic - Our Story"
              />
            )}
          </div>
        </AnimatedSection>

        <p className="text-center max-w-2xl mx-auto mt-8 leading-relaxed" style={{ color: "#9CA3AF" }}>
          Experience the warmth and expertise that makes Welfare Veterinary Clinic
          Abu Dhabi's most trusted choice for pet care.
        </p>
      </div>
    </section>
  );
};

export default VideoStory;
