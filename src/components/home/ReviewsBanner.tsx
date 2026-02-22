import { Star } from "lucide-react";
import AnimatedSection from "../AnimatedSection";

const reviews = [
  { name: "Mohammed K.", text: "Professional service, clean facility, very reasonable prices. Highly recommended!", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Emily R.", text: "Dr. was incredibly gentle with my nervous cat. We've found our forever vet!", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Ahmed H.", text: "Emergency visit at 8pm and they handled everything perfectly. So grateful!", avatar: "https://randomuser.me/api/portraits/men/67.jpg" },
  { name: "Lisa M.", text: "The vaccination packages are great. My puppy is healthy and happy!", avatar: "https://randomuser.me/api/portraits/women/23.jpg" },
  { name: "Sara A.", text: "Best vet clinic in Abu Dhabi! The staff is amazing and truly cares about animals.", avatar: "https://randomuser.me/api/portraits/men/45.jpg" },
  { name: "Omar S.", text: "Excellent dental work on my dog. Modern equipment and caring team.", avatar: "https://randomuser.me/api/portraits/women/56.jpg" },
  { name: "Fatima B.", text: "They saved my cat's life with emergency surgery. Can't thank them enough.", avatar: "https://randomuser.me/api/portraits/men/78.jpg" },
  { name: "James T.", text: "Been bringing all my pets here for years. Consistent quality care every time.", avatar: "https://randomuser.me/api/portraits/women/12.jpg" },
  { name: "Khalid R.", text: "Very affordable prices for the level of care provided. Highly professional.", avatar: "https://randomuser.me/api/portraits/men/52.jpg" },
  { name: "Maria L.", text: "The microchipping service was quick and painless. Great staff all around!", avatar: "https://randomuser.me/api/portraits/women/65.jpg" },
];

const ReviewCard = ({ name, text, avatar }: { name: string; text: string; avatar: string }) => (
  <div
    className="min-w-[360px] rounded-2xl p-6 mx-3 flex flex-col gap-4 transition-all duration-300 hover:border-primary"
    style={{
      background: "#1A1A1A",
      border: "1px solid rgba(200,118,42,0.2)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = "#C8762A";
      e.currentTarget.style.boxShadow = "0 0 30px rgba(200,118,42,0.15)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = "rgba(200,118,42,0.2)";
      e.currentTarget.style.boxShadow = "none";
    }}
  >
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
      ))}
    </div>
    <p className="text-sm leading-relaxed line-clamp-3 italic" style={{ color: "#9CA3AF" }}>
      "{text}"
    </p>
    <div className="flex items-center gap-3 mt-auto">
      <img
        src={avatar}
        alt={name}
        className="w-12 h-12 rounded-full object-cover shrink-0"
        style={{ border: "2px solid #C8762A" }}
        loading="lazy"
      />
      <div className="flex-1">
        <span className="text-base font-semibold text-white block">{name}</span>
        <span className="text-xs font-medium" style={{ color: "#10B981" }}>✓ Verified Google Review</span>
      </div>
    </div>
  </div>
);

const ReviewsBanner = () => {
  const doubled = [...reviews, ...reviews];

  return (
    <section className="py-16 overflow-hidden" style={{ background: "#0A0A0A" }}>
      <AnimatedSection>
        <div className="container mx-auto px-4 lg:px-8 mb-10">
          <div className="flex items-center gap-4 mb-2">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-2xl font-bold text-white">4.7</span>
            <span className="text-sm" style={{ color: "#9CA3AF" }}>from 378 Google Reviews</span>
          </div>
          <h2 className="text-display font-heading font-bold" style={{ color: "#F5F0E8" }}>
            What Our <em className="not-italic font-heading italic" style={{ color: "#C8762A" }}>Clients</em> Say
          </h2>
        </div>
      </AnimatedSection>

      <div className="relative">
        <div className="flex animate-scroll-left">
          {doubled.map((review, i) => (
            <ReviewCard key={i} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsBanner;
