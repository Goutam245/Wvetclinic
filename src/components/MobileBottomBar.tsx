import { Phone, MessageCircle, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const MobileBottomBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass-header border-t border-border/10">
      <div className="grid grid-cols-3 h-16">
        <a
          href="tel:+97126225506"
          className="flex flex-col items-center justify-center gap-1 text-secondary-foreground/80 hover:text-primary transition-colors"
        >
          <Phone className="w-5 h-5" />
          <span className="text-[10px] font-medium">Call</span>
        </a>
        <a
          href="https://wa.me/97126225506"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-secondary-foreground/80 hover:text-primary transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-[10px] font-medium">WhatsApp</span>
        </a>
        <Link
          to="/contact"
          className="flex flex-col items-center justify-center gap-1 text-primary"
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Book</span>
        </Link>
      </div>
    </div>
  );
};

export default MobileBottomBar;
