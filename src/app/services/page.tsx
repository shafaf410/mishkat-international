import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import PageTransition from "@/components/animations/PageTransition";
import SectionHeading from "@/components/ui/SectionHeading";
import FinalCTA from "@/components/home/FinalCTA";
import { SERVICES_DATA } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services Overview | Complete Ground Handling in Saudi Arabia",
  description:
    "Comprehensive B2B ground handling for Hajj & Umrah: Pre-blocked hotel inventory, Basma al Mustaqbal transport fleet, official visa coordination, Ziyarat tours, and VIP delegations.",
};

export default function ServicesPage() {
  const serviceList = [
    { ...SERVICES_DATA["umrah-packages"], num: "01" },
    { ...SERVICES_DATA["visa-processing"], num: "02" },
    { ...SERVICES_DATA["hotel-bookings"], num: "03" },
    { ...SERVICES_DATA["transportation"], num: "04" },
    { ...SERVICES_DATA["ziyarat"], num: "05" },
    { ...SERVICES_DATA["group-vip"], num: "06" },
  ];

  return (
    <PageTransition>
      <div className="bg-cream min-h-screen text-navy pt-24 sm:pt-28">
        {/* Services Hero */}
        <section className="relative py-24 sm:py-36 bg-navy-950 text-cream overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2000&auto=format&fit=crop"
              alt="Haram sanctuary overview"
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-50 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/80" />
          </div>

          <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="max-w-4xl space-y-4">
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold font-semibold block">
                  End-to-End DMC Ground Management
                </span>
                <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-cream font-light leading-[1.08]">
                  EVERY ESSENTIAL SERVICE. ONE GROUND PARTNER.
                </h1>
                <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl pt-2">
                  From pre-purchased hotel blocks and an owned transport fleet to visa support and spiritual Ziyarat tours — Mishkat manages every detail so your agency delivers with total confidence.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Services Grid Section */}
        <section className="py-20 sm:py-32 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              label="Our Capabilities"
              title="TAILORED B2B GROUND SERVICES."
              subtitle="Select any service to examine detailed operational parameters, specifications, and agency contracting terms."
              theme="light"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 mt-12">
            {serviceList.map((service, idx) => (
              <ScrollReveal key={service.slug} delay={idx * 0.1}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex flex-col h-full bg-white border border-navy/10 overflow-hidden transition-all duration-500 hover:border-gold hover:shadow-2xl"
                >
                  {/* Service Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/20 to-transparent pointer-events-none" />

                    <div className="absolute top-4 left-4 w-9 h-9 bg-navy-950/90 border border-gold/40 flex items-center justify-center">
                      <span className="font-mono text-xs font-semibold text-gold">
                        {service.num}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="text-[10px] uppercase tracking-widest text-gold font-sans font-medium">
                        {service.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl text-navy font-normal group-hover:text-gold-dark transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-navy/10 flex items-center justify-between text-xs font-sans font-semibold uppercase tracking-widest text-navy group-hover:text-gold-dark transition-colors">
                      <span>Explore Service Details</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <FinalCTA
          headline="CUSTOMISE YOUR AGENCY'S ITINERARY."
          subheadline="Discuss specific group arrivals, room requirements across Makkah and Madinah, or charter coach programs with our operations desk."
        />
      </div>
    </PageTransition>
  );
}
