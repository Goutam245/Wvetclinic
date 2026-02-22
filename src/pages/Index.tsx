import Layout from "@/components/layout/Layout";
import ScrollProgress from "@/components/ScrollProgress";
import HeroSection from "@/components/home/HeroSection";
import ReviewsBanner from "@/components/home/ReviewsBanner";
import ServicesGrid from "@/components/home/ServicesGrid";
import AboutPreview from "@/components/home/AboutPreview";
import VideoStory from "@/components/home/VideoStory";
import InstagramReels from "@/components/home/InstagramReels";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AppointmentCTA from "@/components/home/AppointmentCTA";
import LocationMap from "@/components/home/LocationMap";

const SectionDivider = () => (
  <div
    className="h-px w-full"
    style={{ background: "linear-gradient(to right, transparent, #C8762A, transparent)" }}
  />
);

const Index = () => {
  return (
    <Layout>
      <ScrollProgress />
      <HeroSection />
      <SectionDivider />
      <ReviewsBanner />
      <SectionDivider />
      <ServicesGrid />
      <SectionDivider />
      <AboutPreview />
      <SectionDivider />
      <VideoStory />
      <SectionDivider />
      <InstagramReels />
      <SectionDivider />
      <WhyChooseUs />
      <SectionDivider />
      <AppointmentCTA />
      <SectionDivider />
      <LocationMap />
    </Layout>
  );
};

export default Index;
