import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, MapPin, Building, Users } from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import PageTransition from "@/components/animations/PageTransition";
import SectionHeading from "@/components/ui/SectionHeading";
import FinalCTA from "@/components/home/FinalCTA";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us | A Legacy of Trust in Makkah al-Mukarramah",
  description:
    "Founded in 2011 in Makkah, Mishkat International provides over 15 years of frontline Hajj and Umrah ground handling for international travel agencies.",
};

export default function AboutPage() {
  const stats = [
    { label: "FOUNDED IN MAKKAH", value: "2011", desc: "Permanent Saudi headquarters" },
    { label: "OPERATIONAL EXPERIENCE", value: "15+", desc: "Years serving global agencies" },
    { label: "GROUND DISPATCH", value: "24/7", desc: "Multilingual field teams" },
    { label: "CORE FOCUS", value: "100% B2B", desc: "No retail pilgrim direct sales" },
  ];

  return (
    <PageTransition>
      <div className="bg-cream min-h-screen text-navy pt-24 sm:pt-28">
        {/* Cinematic Full-Width Hero */}
        <section className="relative py-24 sm:py-36 bg-navy-950 text-cream overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2000&auto=format&fit=crop"
              alt="Makkah al-Mukarramah Aerial View"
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
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-gold/40 bg-navy-900/80 text-[10px] uppercase font-sans tracking-[0.25em] text-gold">
                  Our Origins & Heritage
                </div>
                <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-cream font-light leading-[1.08]">
                  ROOTED IN MAKKAH. CONNECTED TO THE WORLD.
                </h1>
                <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl pt-2">
                  Founded in 2011 and headquartered in the Holy City of Makkah, Mishkat International is an established Saudi Destination Management Company dedicated exclusively to empowering international travel agencies.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Key Numerical Milestones */}
        <div className="bg-navy-900 border-y border-gold/25 py-8 text-cream">
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="space-y-1">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-gold font-semibold block">
                    {s.label}
                  </span>
                  <span className="font-serif text-3xl sm:text-4xl text-cream font-light">
                    {s.value}
                  </span>
                  <span className="text-xs text-cream/60 font-light block">
                    {s.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 02: Company Story & Identity */}
        <section className="py-20 sm:py-32 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal>
                <SectionHeading
                  label="Our Journey"
                  title="FIFTEEN YEARS OF FRONTLINE DEVOTION."
                  theme="light"
                  className="mb-6"
                />

                <div className="space-y-4 text-charcoal/85 text-base sm:text-lg leading-relaxed font-light">
                  <p>
                    Established in 2011 in Makkah al-Mukarramah, Mishkat International was founded on a simple yet unyielding principle: international travel agents need a dependable, sovereign Saudi ground operator who understands that every pilgrim&apos;s journey is sacred.
                  </p>
                  <p>
                    Over fifteen years, our leadership has navigated every nuance of the evolving Saudi pilgrimage ecosystem — from the introduction of digital visa platforms to the expansion of Haramain transit infrastructure and hotel development.
                  </p>
                  <p>
                    Today, Mishkat operates as a comprehensive Destination Management Company (DMC), bridging global agencies from the United Kingdom, Europe, North America, Southeast Asia, South Asia, and Africa with verified, pre-purchased hotel blocks and owned ground transport.
                  </p>
                </div>

                <div className="p-5 bg-white border border-gold/40 shadow-sm mt-6">
                  <span className="text-xs font-sans uppercase tracking-widest text-gold-dark font-semibold block mb-1">
                    Strict B2B Model
                  </span>
                  <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                    We never compete with our clients. We do not sell retail packages or operate consumer-facing booking websites. Our single operational objective is to make our travel agent partners look exceptional in the eyes of their pilgrims.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal direction="right" delay={0.2}>
                <div className="relative aspect-[4/3] w-full overflow-hidden shadow-2xl border border-navy/10 group">
                  <Image
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1400&auto=format&fit=crop"
                    alt="Abraj Al Bait Clock Tower and Holy Mosque Sanctuary"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-navy-950/90 backdrop-blur-md border border-gold/30 text-cream">
                    <p className="text-[10px] uppercase tracking-widest text-gold font-sans font-medium">
                      Physical Presence in Makkah
                    </p>
                    <p className="text-xs text-cream/80 mt-1 font-light">
                      Balad al Ameen Complex, Batha al Quraish, Makkah, Saudi Arabia.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Section 03: Operational Philosophy */}
        <section className="py-20 sm:py-28 bg-white border-t border-navy/10">
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <SectionHeading
                label="Our Core Principles"
                title="OPERATIONAL RIGOUR AT EVERY LINK."
                subtitle="How Mishkat International translates local Saudi presence into effortless agency delivery."
                theme="light"
                align="center"
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <ScrollReveal delay={0.1}>
                <div className="p-8 bg-cream/40 border border-navy/10 h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="font-mono text-sm text-gold font-semibold">01</span>
                    <h3 className="font-serif text-2xl text-navy font-normal">
                      Local Knowledge & Clout
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                      Deep-rooted relationships with major hotel tower operators in Makkah and Madinah ensure pre-secured allocations even during Ramadan and Hajj peaks.
                    </p>
                  </div>
                  <div className="text-[11px] text-gold-dark font-sans uppercase tracking-widest">
                    Pre-Purchased Inventory
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="p-8 bg-cream/40 border border-navy/10 h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="font-mono text-sm text-gold font-semibold">02</span>
                    <h3 className="font-serif text-2xl text-navy font-normal">
                      Fleet Autonomy
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                      By controlling our group mobility company, Basma al Mustaqbal, we control dispatch times, coach cleanliness, driver vetting, and airport baggage handovers.
                    </p>
                  </div>
                  <div className="text-[11px] text-gold-dark font-sans uppercase tracking-widest">
                    Basma al Mustaqbal Fleet
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="p-8 bg-cream/40 border border-navy/10 h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="font-mono text-sm text-gold font-semibold">03</span>
                    <h3 className="font-serif text-2xl text-navy font-normal">
                      Continuous Back-Office
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed">
                      Supported by NOMO Travel Solutions in India, our operations center provides 24/7 real-time manifest updates, passenger tracking, and instant invoicing.
                    </p>
                  </div>
                  <div className="text-[11px] text-gold-dark font-sans uppercase tracking-widest">
                    NOMO Travel Solutions Hub
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Section 04: Our Leadership Framework */}
        <section className="py-20 sm:py-28 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              label="Operational Leadership"
              title="EXPERIENCED FIELD MANAGEMENT."
              subtitle="Our operations are steered by seasoned Saudi pilgrimage veterans who have spent over a decade leading on-ground logistics across Makkah and Madinah."
              theme="light"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                role: "Director of In-Kingdom Operations",
                division: "Makkah Central Headquarters",
                desc: "Oversees ground coordination, Haram plaza field teams, and hotel room distribution across all Makkah sectors.",
              },
              {
                role: "Head of Fleet & Ground Logistics",
                division: "Basma al Mustaqbal Mobility",
                desc: "Manages bus manifests, airport meet-and-assist terminals in Jeddah and Madinah, and intercity transit safety.",
              },
              {
                role: "Chief of Partner Agency Accounts",
                division: "Global Travel Agency Desk",
                desc: "Leads key account contracting, transparent B2B pricing, and real-time inventory allocation for international agencies.",
              },
            ].map((lead, idx) => (
              <ScrollReveal key={lead.role} delay={idx * 0.15}>
                <div className="p-6 sm:p-8 bg-white border border-navy/10 shadow-sm space-y-4">
                  <div className="w-12 h-12 bg-navy/5 border border-gold/40 flex items-center justify-center text-navy">
                    <Users className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-sans uppercase tracking-widest text-gold-dark font-semibold">
                      {lead.division}
                    </span>
                    <h4 className="font-serif text-xl text-navy font-medium">
                      {lead.role}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal/75 font-light leading-relaxed">
                    {lead.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Section 05: The Mishkat Group Preview */}
        <section className="py-20 sm:py-28 bg-navy-950 text-cream border-t border-gold/20">
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <ScrollReveal>
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold font-semibold">
                Corporate Ecosystem
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-cream font-light max-w-2xl mx-auto">
                One Vision. Three Connected Operations.
              </h2>
              <p className="text-sm sm:text-base text-cream/75 max-w-xl mx-auto font-light leading-relaxed">
                Learn more about how Mishkat International, Basma al Mustaqbal, and NOMO Travel Solutions work in unified harmony.
              </p>
              <div className="pt-4">
                <Link
                  href="/group"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-navy-950 text-xs font-sans uppercase tracking-widest font-semibold hover:bg-gold-light transition-colors group"
                >
                  <span>Explore Our Group Structure</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Final CTA */}
        <FinalCTA />
      </div>
    </PageTransition>
  );
}
