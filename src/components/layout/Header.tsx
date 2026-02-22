import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/welfare-logo.jpg";
import { preventiveServices, hospitalServices } from "@/data/services";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Services", path: "/services", hasMega: true },
  { label: "Prices", path: "/prices" },
  { label: "Contact Us", path: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path || (path === "/services" && location.pathname.startsWith("/services"));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-header">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Welfare Veterinary Clinic"
              className="w-[85px] max-h-[50px] md:w-[80px] md:max-h-[48px] max-[767px]:w-[70px] max-[767px]:max-h-[42px] h-auto object-contain block"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.hasMega ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center gap-1 text-sm font-medium transition-colors duration-300 ${
                      isActive(link.path) ? "text-primary" : "text-white/80 hover:text-primary"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`} />
                  </Link>
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[520px] rounded-xl overflow-hidden shadow-2xl"
                        style={{ background: "#111111", borderTop: "2px solid #C8762A" }}
                      >
                        <div className="grid grid-cols-2 gap-0 p-6">
                          {/* Preventive Care column */}
                          <div className="pr-6 border-r" style={{ borderColor: "rgba(200,118,42,0.15)" }}>
                            <p className="text-xs font-semibold uppercase tracking-[2px] mb-4" style={{ color: "#C8762A" }}>
                              🐱 Preventive Care
                            </p>
                            <div className="space-y-1">
                              {preventiveServices.map((s) => (
                                <Link
                                  key={s.slug}
                                  to={`/services/${s.slug}`}
                                  className="block px-3 py-2 text-sm rounded-lg text-white/70 hover:text-primary hover:bg-white/5 transition-colors"
                                >
                                  {s.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                          {/* Animal Hospital column */}
                          <div className="pl-6">
                            <p className="text-xs font-semibold uppercase tracking-[2px] mb-4" style={{ color: "#C8762A" }}>
                              🏥 Animal Hospital
                            </p>
                            <div className="space-y-1">
                              {hospitalServices.map((s) => (
                                <Link
                                  key={s.slug}
                                  to={`/services/${s.slug}`}
                                  className="block px-3 py-2 text-sm rounded-lg text-white/70 hover:text-primary hover:bg-white/5 transition-colors"
                                >
                                  {s.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                        {/* View all link */}
                        <div className="px-6 py-3" style={{ background: "rgba(200,118,42,0.05)", borderTop: "1px solid rgba(200,118,42,0.1)" }}>
                          <Link to="/services" className="text-sm font-medium text-primary hover:underline">
                            View All Services →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`text-sm font-medium transition-colors duration-300 ${
                    isActive(link.path) ? "text-primary" : "text-white/80 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+97126225506" className="flex items-center gap-2 text-sm text-white/70 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              +971 2 622 5506
            </a>
            <Link
              to="/contact"
              className="gradient-brand text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-semibold hover:scale-105 transition-transform shadow-lg"
              style={{ boxShadow: "var(--shadow-brand)" }}
            >
              Book Now
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
            style={{ background: "hsl(0,0%,5%)" }}
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-2">
              {navLinks.map((link) =>
                link.hasMega ? (
                  <div key={link.label}>
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className={`flex items-center justify-between w-full text-base font-medium py-2 transition-colors ${
                        isActive(link.path) ? "text-primary" : "text-white/80"
                      }`}
                    >
                      {link.label}
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-4"
                        >
                          <p className="text-xs font-semibold uppercase tracking-[2px] py-2" style={{ color: "#C8762A" }}>Preventive Care</p>
                          {preventiveServices.map((s) => (
                            <Link key={s.slug} to={`/services/${s.slug}`} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-white/60 hover:text-primary">
                              {s.title}
                            </Link>
                          ))}
                          <p className="text-xs font-semibold uppercase tracking-[2px] py-2 mt-2" style={{ color: "#C8762A" }}>Animal Hospital</p>
                          {hospitalServices.map((s) => (
                            <Link key={s.slug} to={`/services/${s.slug}`} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-white/60 hover:text-primary">
                              {s.title}
                            </Link>
                          ))}
                          <Link to="/services" onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-primary font-medium mt-2">
                            View All Services →
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`text-base font-medium py-2 transition-colors ${
                      isActive(link.path) ? "text-primary" : "text-white/80"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="gradient-brand text-primary-foreground px-6 py-3 rounded-lg text-sm font-semibold text-center mt-2"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
