import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, Bus, Laptop, ArrowUpRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import PageTransition from "@/components/animations/PageTransition";
import SectionHeading from "@/components/ui/SectionHeading";
import FinalCTA from "@/components/home/FinalCTA";
import { GROUP_COMPANIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "The Mishkat Group | One Vision. Three Connected Operations",
  description:
    "An integrated corporate synergy: Mishkat International (Saudi DMC), Basma al Mustaqbal (Transportation Fleet), and NOMO Travel Solutions (Technology & India Operations Hub).",
};

export default function GroupPage() {
  return (
    <PageTransition>
      <div className="bg-cream min-h-screen text-navy pt-24 sm:pt-28">
        {/* Cinematic Hero */}
        <section className="relative py-24 sm:py-36 bg-navy-950 text-cream overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2000&auto=format&fit=crop"
              alt="Mishkat Group Infrastructure"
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
                  Integrated Corporate Synergy
                </span>
                <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-cream font-light leading-[1.08]">
                  ONE VISION. THREE CONNECTED OPERATIONS.
                </h1>
                <p className="text-base sm:text-xl text-cream/80 font-light leading-relaxed max-w-2xl pt-2">
                  A united operational structure providing international travel agencies with seamless local Saudi ground management, direct fleet ownership, and round-the-clock technology support.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Animated Relationship Diagram Section */}
        <section className="py-20 sm:py-28 bg-navy-900 text-cream border-y border-gold/25 relative overflow-hidden">
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollReveal>
              <div className="max-w-2xl mx-auto space-y-2 mb-16">
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold font-semibold">
                  Ecosystem Architecture
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-cream font-light">
                  How the Group Operates for Your Agency
                </h2>
                <p className="text-xs sm:text-sm text-cream/70 font-light">
                  Mishkat International serves as the sovereign central entity, harmonizing mobility and technology into a single, cohesive service delivery.
                </p>
              </div>

              {/* Graphic Flow Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-5xl mx-auto relative">
                {/* Entity 1: Basma al Mustaqbal */}
                <div className="p-6 bg-navy-950 border border-gold/30 shadow-xl space-y-3">
                  <div className="w-12 h-12 bg-navy-900 border border-gold/40 mx-auto flex items-center justify-center text-gold">
                    <Bus className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-cream font-medium">
                    Basma al Mustaqbal
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold">
                    Owned Fleet Logistics
                  </p>
                  <p className="text-xs text-cream/70 font-light leading-relaxed">
                    Airport meet & assist, intercity routes, ziyarat coaches, and VIP chauffeur vehicles across Saudi Arabia.
                  </p>
                </div>

                {/* Central Hub: Mishkat International */}
                <div className="p-8 bg-navy-950 border-2 border-gold shadow-2xl space-y-4 lg:-translate-y-4 relative">
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-gold text-navy-950 text-[9px] uppercase font-sans tracking-widest font-bold">
                    Central DMC Authority
                  </div>
                  <div className="w-14 h-14 bg-navy-900 border border-gold mx-auto flex items-center justify-center text-gold">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl text-cream font-medium">
                    Mishkat International
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold">
                    Makkah al-Mukarramah · KSA
                  </p>
                  <p className="text-xs text-cream/80 font-light leading-relaxed">
                    Flagship DMC arm holding direct hotel contracts, ministry coordination, and single point of B2B responsibility.
                  </p>
                </div>

                {/* Entity 3: NOMO Travel Solutions */}
                <div className="p-6 bg-navy-950 border border-gold/30 shadow-xl space-y-3">
                  <div className="w-12 h-12 bg-navy-900 border border-gold/40 mx-auto flex items-center justify-center text-gold">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-cream font-medium">
                    NOMO Travel Solutions
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-gold font-sans font-semibold">
                    India · Technology Hub
                  </p>
                  <p className="text-xs text-cream/70 font-light leading-relaxed">
                    Modern back-office systems, live GPS vehicle tracking, reservation automation, and 24/7 agency liaison.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* In-Depth Profiles of All Three Companies */}
        <section className="py-20 sm:py-32 max-w-content mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {GROUP_COMPANIES.map((company, idx) => (
            <ScrollReveal key={company.id} delay={idx * 0.15}>
              <div className="bg-white border border-navy/10 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                {/* Photo */}
                <div
                  className={`lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[340px] bg-navy-950 ${
                    idx % 2 === 1 ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Image
                    src={company.image}
                    alt={company.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-navy-950/90 border border-gold/40 text-[10px] uppercase font-sans tracking-widest text-gold">
                    {company.subtitle}
                  </div>
                </div>

                {/* Narrative & Details */}
                <div
                  className={`lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6 ${
                    idx % 2 === 1 ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-gold-dark font-semibold">
                        Company 0{idx + 1}
                      </span>
                      <span className="text-xs text-charcoal/50 font-mono">
                        {company.location}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl text-navy font-light">
                      {company.name}
                    </h3>

                    <p className="text-xs font-sans uppercase tracking-wider text-gold-dark font-medium">
                      {company.role}
                    </p>

                    <p className="text-sm text-charcoal/80 font-light leading-relaxed pt-1">
                      {company.description}
                    </p>

                    <div className="pt-2 border-t border-navy/10 space-y-2">
                      <div className="text-xs flex items-start gap-2 text-charcoal/80">
                        <strong className="text-navy font-medium shrink-0">Primary Scope:</strong>
                        <span>{company.focus}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-navy/10 flex items-center justify-between">
                    <span className="text-[11px] font-sans text-charcoal/60 uppercase tracking-wider">
                      Fully Integrated Group Arm
                    </span>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs uppercase font-sans font-semibold tracking-widest text-navy hover:text-gold-dark transition-colors"
                    >
                      <span>Inquire with Group</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </section>

        {/* Final CTA */}
        <FinalCTA
          headline="PARTNER WITH AN INTEGRATED SAUDI ECOSYSTEM."
          subheadline="One Master Agreement. Verified Hotel Blocks. Owned Fleet Mobility. 24/7 Tech-Powered Agency Liaison."
        />
      </div>
    </PageTransition>
  );
}
