import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter, Linkedin } from "lucide-react";
import logo from "@/assets/welfare-logo.jpg";

const Footer = () => {
  return (
    <footer style={{ background: "#050505" }} className="text-white">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <img
              src={logo}
              alt="Welfare Veterinary Clinic"
              className="w-[80px] max-h-[50px] h-auto object-contain mb-4 rounded-lg px-1.5 py-1"
              style={{ filter: "brightness(1.1)", background: "rgba(255,255,255,0.07)" }}
            />
            <p className="text-white/50 text-sm leading-relaxed mt-4">
              Abu Dhabi's most trusted veterinary clinic. Providing compassionate,
              expert care for your furry family members since 2014.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary font-subhead text-lg mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Our Services", path: "/services" },
                { label: "Prices", path: "/prices" },
                { label: "Contact Us", path: "/contact" },
              ].map((link) => (
                <Link key={link.label} to={link.path} className="text-sm text-white/50 hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-primary font-subhead text-lg mb-6">Services</h4>
            <div className="flex flex-col gap-3">
              {["Pet Vaccination", "Pet Dentistry", "Pet Surgery", "Pet Emergency", "Pet Ultrasound", "Spay & Neuter"].map((s) => (
                <Link key={s} to="/services" className="text-sm text-white/50 hover:text-primary transition-colors">{s}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-primary font-subhead text-lg mb-6">Contact Info</h4>
            <div className="flex flex-col gap-4">
              <a href="https://maps.google.com/?q=Welfare+Veterinary+Clinic+Abu+Dhabi" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm text-white/50 hover:text-primary transition-colors">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                Muroor Rd, Al Nahyan, Zone 1, Abu Dhabi, UAE
              </a>
              <a href="tel:+97126225506" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 shrink-0 text-primary" />+971 2 622 5506
              </a>
              <a href="mailto:contact@wvetclinic.com" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 shrink-0 text-primary" />contact@wvetclinic.com
              </a>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <Clock className="w-4 h-4 shrink-0 text-primary" />Mon – Fri / 9:00 – 22:00
              </div>
              <a href="https://www.instagram.com/welfareveterinaryclinic/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary transition-colors">
                <Instagram className="w-4 h-4 shrink-0 text-primary" />@welfareveterinaryclinic
              </a>
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="h-px mt-12 mb-8" style={{ background: "linear-gradient(90deg, transparent, #C8762A, transparent)" }} />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} wvetclinic.com — Professional veterinary services, UAE – Abu Dhabi. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3">
            {[
              { Icon: Facebook, href: "#" },
              { Icon: Twitter, href: "#" },
              { Icon: Instagram, href: "https://www.instagram.com/welfareveterinaryclinic/" },
              { Icon: Linkedin, href: "#" },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-primary hover:border-primary transition-colors"
                aria-label={Icon.displayName}>
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
