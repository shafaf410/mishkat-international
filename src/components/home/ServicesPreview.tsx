"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { 
  ArrowUpRight, 
  Compass, 
  FileCheck2, 
  Building2, 
  Bus, 
  MapPin, 
  Crown 
} from "lucide-react";
import { SERVICES_DATA } from "@/lib/services";
import ScrollReveal from "../animations/ScrollReveal";
import SectionHeading from "../ui/SectionHeading";

export default function ServicesPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  const serviceList = [
    { ...SERVICES_DATA["umrah-packages"], num: "01", icon: Compass },
    { ...SERVICES_DATA["visa-processing"], num: "02", icon: FileCheck2 },
    { ...SERVICES_DATA["hotel-bookings"], num: "03", icon: Building2 },
    { ...SERVICES_DATA["transportation"], num: "04", icon: Bus },
    { ...SERVICES_DATA["ziyarat"], num: "05", icon: MapPin },
    { ...SERVICES_DATA["group-vip"], num: "06", icon: Crown },
  ];

  return (
    <section ref={containerRef} className="py-24 sm:py-32 bg-transparent text-white relative">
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
          {serviceList.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
                transition={{
                  duration: 0.8,
                  delay: 0.12 + (idx % 3) * 0.12 + Math.floor(idx / 3) * 0.18,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex flex-col h-full bg-white/95 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden transition-all duration-500 hover:border-gold hover:shadow-2xl shadow-lg hover:-translate-y-2"
                >
                  {/* Visual: Static rock-solid image (NO clip/wipe motion inside) */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent pointer-events-none" />

                    {/* Animated Service Icon & Number Badge */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0, rotate: -12 }}
                      animate={isInView ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 0, opacity: 0, rotate: -12 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 22,
                        delay: 0.28 + (idx % 3) * 0.12 + Math.floor(idx / 3) * 0.18,
                      }}
                      className="absolute top-4 left-4 h-8 px-2.5 bg-navy-950/95 border border-gold/50 flex items-center gap-1.5 shadow-lg backdrop-blur-md z-10"
                    >
                      <Icon className="w-3.5 h-3.5 text-gold stroke-[2]" />
                      <span className="font-mono text-xs font-semibold text-gold">
                        {service.num}
                      </span>
                    </motion.div>

                    {/* Animated Subtitle Tag */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.38 + (idx % 3) * 0.12 + Math.floor(idx / 3) * 0.18,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="absolute bottom-3 left-4 right-4 z-10"
                    >
                      <span className="text-[10px] uppercase tracking-widest text-gold font-sans font-medium bg-navy-950/85 px-2.5 py-1 border border-gold/25 backdrop-blur-md inline-block shadow-md">
                        {service.subtitle}
                      </span>
                    </motion.div>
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
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.45 + (idx % 3) * 0.12 + Math.floor(idx / 3) * 0.18,
                        }}
                        className="w-7 h-7 rounded-full bg-navy/5 group-hover:bg-gold group-hover:text-navy-950 flex items-center justify-center transition-all duration-300"
                      >
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
