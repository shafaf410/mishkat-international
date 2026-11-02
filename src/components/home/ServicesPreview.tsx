"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICES_DATA } from "@/lib/services";
import ScrollReveal from "../animations/ScrollReveal";
import SectionHeading from "../ui/SectionHeading";

export default function ServicesPreview() {
  const serviceList = [
    { ...SERVICES_DATA["umrah-packages"], num: "01" },
    { ...SERVICES_DATA["visa-processing"], num: "02" },
    { ...SERVICES_DATA["hotel-bookings"], num: "03" },
    { ...SERVICES_DATA["transportation"], num: "04" },
    { ...SERVICES_DATA["ziyarat"], num: "05" },
    { ...SERVICES_DATA["group-vip"], num: "06" },
  ];

  return (
    <section className="py-24 sm:py-32 bg-cream text-navy relative border-t border-navy/5">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionHeading
              label="Comprehensive Offerings"
              title="COMPLETE GROUND HANDLING. ONE RELIABLE PARTNER."
              subtitle="End-to-end DMC capabilities eliminating intermediate brokers and multi-vendor operational strain."
              theme="light"
              className="mb-0"
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase font-sans font-semibold tracking-widest text-navy hover:text-gold-dark transition-colors pb-1 border-b border-navy/30 shrink-0 self-start md:self-end group"
            >
              <span>View All Services Overview</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((service, idx) => (
            <ScrollReveal key={service.slug} delay={idx * 0.1}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex flex-col h-full bg-white border border-navy/10 overflow-hidden transition-all duration-500 hover:border-gold hover:shadow-xl"
              >
                {/* Visual */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/20 to-transparent pointer-events-none" />

                  {/* Service Number */}
                  <div className="absolute top-4 left-4 w-8 h-8 bg-navy-950/90 border border-gold/40 flex items-center justify-center">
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

                {/* Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl text-navy font-normal group-hover:text-gold-dark transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/80 font-light leading-relaxed line-clamp-3">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-navy/10 flex items-center justify-between text-xs font-sans font-semibold uppercase tracking-widest text-navy group-hover:text-gold-dark transition-colors">
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
