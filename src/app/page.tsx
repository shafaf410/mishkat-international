import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import Pillars from "@/components/home/Pillars";
import DestinationsPreview from "@/components/home/DestinationsPreview";
import ServicesPreview from "@/components/home/ServicesPreview";
import GroupPreview from "@/components/home/GroupPreview";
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
      <DestinationsPreview />
      <ServicesPreview />
      <GroupPreview />
      <WhyMishkat />
      <PartnershipTimeline />
      <BrandPromise />
      <FinalCTA />
    </PageTransition>
  );
}

