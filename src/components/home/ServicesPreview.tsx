"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES_DATA } from "@/lib/services";
import ScrollReveal from "../animations/ScrollReveal";
import ClipRevealImage from "../animations/ClipRevealImage";
import SectionHeading from "../ui/SectionHeading";

export default function ServicesPreview() {
  const serviceList = [
    { ...SERVICES_DATA["umrah-packages"], num: "01", dir: "left-to-right" as const },
    { ...SERVICES_DATA["visa-processing"], num: "02", dir: "right-to-left" as const },
    { ...SERVICES_DATA["hotel-bookings"], num: "03", dir: "bottom-to-top" as const },
    { ...SERVICES_DATA["transportation"], num: "04", dir: "left-to-right" as const },
    { ...SERVICES_DATA["ziyarat"], num: "05", dir: "bottom-to-top" as const },
    { ...SERVICES_DATA["group-vip"], num: "06", dir: "right-to-left" as const },
  ];

  return (
    <section className="py-24 sm:py-32 bg-transparent text-white relative">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionHeading
              label="Comprehensive Offerings"
              title="COMPLETE GROUND HANDLING. ONE RELIABLE PARTNER."
              subtitle="End-to-end DMC capabilities eliminating intermediate brokers and multi-vendor operational strain."
              theme="dark"
              className="mb-0"
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase font-sans font-semibold tracking-widest text-gold hover:text-white transition-colors pb-1 border-b border-gold/40 shrink-0 self-start md:self-end group"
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
                className="group flex flex-col h-full bg-white/95 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden transition-all duration-500 hover:border-gold hover:shadow-2xl shadow-lg hover:-translate-y-1.5"
              >
                {/* Visual with Clipping Mask */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                  <ClipRevealImage
                    src={service.image}
                    alt={service.title}
                    aspectRatio="aspect-[16/10]"
                    direction={service.dir}
                    delay={idx * 0.1}
                    imageClassName="group-hover:scale-108 transition-transform duration-700"
                  />

                  {/* Service Number */}
                  <div className="absolute top-4 left-4 w-8 h-8 bg-navy-950/90 border border-gold/40 flex items-center justify-center z-10">
                    <span className="font-mono text-xs font-semibold text-gold">
                      {service.num}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 z-10">
                    <span className="text-[10px] uppercase tracking-widest text-gold font-sans font-medium bg-navy-950/75 px-2 py-0.5 border border-gold/25">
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
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 text-gold-dark" />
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
