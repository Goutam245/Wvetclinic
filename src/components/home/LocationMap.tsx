import { MapPin, Phone, Mail, Clock } from "lucide-react";
import AnimatedSection from "../AnimatedSection";

const LocationMap = () => {
  return (
    <section className="relative">
      {/* Google Maps Embed */}
      <div className="w-full h-[500px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3631.0!2d54.3773!3d24.4539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e665b7f0dbe35%3A0x259fc5d06428fd05!2sWelfare%20Veterinary%20Clinic!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Welfare Veterinary Clinic location on Google Maps"
        />
      </div>

      {/* Info overlay card */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 md:bottom-8 z-10 w-[90%] md:w-auto">
        <AnimatedSection>
          <div className="glass-card rounded-2xl p-8 max-w-sm" style={{ background: "hsla(0,0%,5%,0.9)" }}>
            <h3 className="font-subhead text-lg font-semibold text-white mb-5">Visit Us</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <span className="text-white/70">Muroor Rd, Al Nahyan, Zone 1, Abu Dhabi, UAE</span>
              </div>
              <a href="tel:+97126225506" className="flex items-center gap-3 text-sm text-white/70 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 shrink-0 text-primary" />
                +971 2 622 5506
              </a>
              <a href="mailto:contact@wvetclinic.com" className="flex items-center gap-3 text-sm text-white/70 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 shrink-0 text-primary" />
                contact@wvetclinic.com
              </a>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Clock className="w-4 h-4 shrink-0 text-primary" />
                Mon–Fri: 9:00 AM – 10:00 PM
              </div>
              <a
                href="https://maps.google.com/?q=Welfare+Veterinary+Clinic+Abu+Dhabi"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-brand text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-semibold text-center mt-2 hover:opacity-90 transition-opacity"
              >
                Get Directions
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default LocationMap;
