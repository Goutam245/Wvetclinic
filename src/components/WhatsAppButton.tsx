import { useState } from "react";

const WhatsAppButton = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href="https://wa.me/97126225506?text=Hello%20Welfare%20Veterinary%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 md:bottom-6 right-6 z-[9999] w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-transform hover:scale-110"
      style={{
        background: "#25D366",
        animation: "whatsapp-pulse 2s infinite",
      }}
      aria-label="Chat on WhatsApp"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 md:w-8 md:h-8 fill-white">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.908 15.908 0 0016.004 32C24.826 32 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.312 22.594c-.39 1.1-1.932 2.012-3.184 2.278-.856.18-1.974.324-5.738-1.234-4.818-1.994-7.916-6.878-8.158-7.196-.232-.318-1.95-2.598-1.95-4.956s1.234-3.516 1.672-3.996c.44-.48.956-.6 1.274-.6.318 0 .636.002.914.016.294.014.688-.112 1.076.822.39.94 1.326 3.238 1.444 3.472.118.234.196.506.04.818-.156.318-.236.516-.468.794-.234.278-.49.622-.702.834-.234.234-.476.488-.204.958.272.468 1.212 2 2.602 3.24 1.784 1.59 3.286 2.084 3.754 2.318.468.234.742.196 1.014-.118.272-.318 1.172-1.37 1.484-1.84.312-.468.624-.39 1.054-.234.43.156 2.728 1.288 3.196 1.522.468.234.78.352.898.546.118.196.118 1.118-.272 2.216z"/>
      </svg>

      {/* Tooltip */}
      {hovered && (
        <span
          className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium text-white pointer-events-none"
          style={{ background: "#1A1A1A" }}
        >
          Chat with us on WhatsApp
        </span>
      )}
    </a>
  );
};

export default WhatsAppButton;
