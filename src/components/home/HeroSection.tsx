import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Clock, Award, Users } from "lucide-react";
const heroImg = "https://images.pexels.com/photos/6235232/pexels-photo-6235232.jpeg?auto=compress&cs=tinysrgb&w=1920";

const stats = [
  { icon: Star, label: "Google Rating", value: "4.7★" },
  { icon: Users, label: "Reviews", value: "378+" },
  { icon: Award, label: "Years Excellence", value: "10+" },
  { icon: Clock, label: "Mon–Fri", value: "9–22:00" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* YouTube Video Background */}
      <div className="absolute inset-0 z-[1]">
        <iframe
          src="https://www.youtube.com/embed/jPia8J0hanc?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&playlist=jPia8J0hanc&vq=hd1080&playsinline=1"
          className="absolute top-1/2 left-1/2 border-none pointer-events-none"
          style={{
            transform: "translate(-50%, -50%) scale(1.2)",
            width: "100vw",
            height: "56.25vw",
            minHeight: "100vh",
            minWidth: "177.77vh",
          }}
          allow="autoplay; encrypted-media"
          title="Welfare Veterinary Clinic hero video"
        />
        {/* Fallback image */}
        <img
          src={heroImg}
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        {/* Strong dark overlay for text readability */}
        <div
          className="absolute inset-0 z-[10]"
          style={{
            background:
              "linear-gradient(to right, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.75) 55%, rgba(5,5,5,0.30) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-[20] container mx-auto px-4 lg:px-8 py-32">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-primary font-medium text-sm tracking-[0.2em] uppercase mb-6"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}
          >
            Welfare Veterinary Clinic — Abu Dhabi
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-4xl md:text-[80px] md:leading-[1.05] font-heading font-bold leading-tight mb-6"
            style={{ color: "#F5F0E8", textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}
          >
            Abu Dhabi's Most{" "}
            <em className="not-italic font-heading italic" style={{ color: "#C8762A" }}>Trusted</em>{" "}
            Veterinary Care
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-lg text-white/70 max-w-xl mb-10 leading-relaxed"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}
          >
            Expert veterinary services with compassion and cutting-edge
            technology. Because your pets deserve the very best care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/contact"
              className="gradient-brand text-primary-foreground px-8 py-4 rounded-lg font-semibold text-center hover:scale-105 transition-transform inline-flex items-center justify-center gap-2"
              style={{ boxShadow: "var(--shadow-brand)" }}
            >
              Book Appointment
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/services"
              className="border border-white/30 text-white px-8 py-4 rounded-lg font-semibold text-center hover:border-primary hover:text-primary transition-colors inline-block"
            >
              Our Services
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.7 }}
        className="absolute bottom-0 left-0 right-0 z-10"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="glass-card rounded-t-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg gradient-brand flex items-center justify-center shrink-0">
                  <stat.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-lg font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-white/50">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
