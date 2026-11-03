import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import Pillars from "@/components/home/Pillars";
import ServicesPreview from "@/components/home/ServicesPreview";
import WhyMishkat from "@/components/home/WhyMishkat";
import PartnershipTimeline from "@/components/home/PartnershipTimeline";
import BrandPromise from "@/components/home/BrandPromise";
import FinalCTA from "@/components/home/FinalCTA";
import PageTransition from "@/components/animations/PageTransition";

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <AboutPreview />
      <Pillars />
      <ServicesPreview />
      <WhyMishkat />
      <PartnershipTimeline />
      <BrandPromise />
      <FinalCTA />
    </PageTransition>
  );
}
