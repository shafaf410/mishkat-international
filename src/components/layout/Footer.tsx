import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";
import { MapPin, Phone, Mail, Globe, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0B1930] text-[#E6CA8C] border-t border-[#C5A46D]/45 relative overflow-hidden">
      {/* Subtle Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-pattern-arch opacity-15 pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-[#C5A46D]/25">
          {/* Col 1: Brand & Positioning */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16">
                <Image
                  src="/images/mishkat-arch-emblem.png"
                  alt="Mishkat International Architectural Arch Emblem"
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-[26px] tracking-wider text-[#F2D89B] font-semibold leading-none">
                  MISHKAT
                </span>
                <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.3em] uppercase text-[#D4B064] font-semibold mt-1">
                  INTERNATIONAL
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#DFC386] font-medium leading-relaxed">
              Saudi-based Hajj and Umrah Destination Management Company headquartered in Makkah al-Mukarramah, established in 2011. Serving international travel agencies with reliable ground handling across the Two Holy Cities.
            </p>

            <div className="p-3.5 bg-[#122645]/90 border border-[#C5A46D]/45 text-[11px] text-[#DFC386] font-medium tracking-wide leading-relaxed shadow-sm">
              <strong className="font-bold text-[#F2D89B] block uppercase tracking-widest text-[10px] mb-1">
                B2B Sole Positioning
              </strong>
              We do not sell to pilgrims directly. We partner exclusively with registered travel agencies and tour operators worldwide.
            </div>
          </div>

          {/* Col 2: Services Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#F2D89B] font-bold">
              Ground Services
            </h4>
            <ul className="space-y-2.5 text-xs text-[#DFC386] font-medium">
              <li>
                <Link href="/services/umrah-packages" className="hover:text-[#F8E6BA] transition-colors flex items-center gap-1 group">
                  <span>Umrah Packages</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#F2D89B]" />
                </Link>
              </li>
              <li>
                <Link href="/services/visa-processing" className="hover:text-[#F8E6BA] transition-colors flex items-center gap-1 group">
                  <span>Visa Processing Support</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#F2D89B]" />
                </Link>
              </li>
              <li>
                <Link href="/services/hotel-bookings" className="hover:text-[#F8E6BA] transition-colors flex items-center gap-1 group">
                  <span>Hotel Bookings (Pre-Blocked)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#F2D89B]" />
                </Link>
              </li>
              <li>
                <Link href="/services/transportation" className="hover:text-[#F8E6BA] transition-colors flex items-center gap-1 group">
                  <span>Ground Transportation (Basma Fleet)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#F2D89B]" />
                </Link>
              </li>
              <li>
                <Link href="/services/ziyarat" className="hover:text-[#F8E6BA] transition-colors flex items-center gap-1 group">
                  <span>Ziyarat Guided Tours</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#F2D89B]" />
                </Link>
              </li>
              <li>
                <Link href="/services/group-vip" className="hover:text-[#F8E6BA] transition-colors flex items-center gap-1 group">
                  <span>Group & VIP Ground Handling</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#F2D89B]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Destinations & Group */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#F2D89B] font-bold">
              Ecosystem
            </h4>
            <ul className="space-y-2.5 text-xs text-[#DFC386] font-medium">
              <li>
                <Link href="/destinations/makkah" className="hover:text-[#F8E6BA] transition-colors">
                  Makkah al-Mukarramah
                </Link>
              </li>
              <li>
                <Link href="/destinations/madinah" className="hover:text-[#F8E6BA] transition-colors">
                  Madinah al-Munawwarah
                </Link>
              </li>
              <li>
                <Link href="/destinations/jeddah" className="hover:text-[#F8E6BA] transition-colors">
                  Jeddah
                </Link>
              </li>
              <li>
                <Link href="/group" className="hover:text-[#F8E6BA] transition-colors">
                  Mishkat Group Structure
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F8E6BA] transition-colors">
                  About Our Legacy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F8E6BA] transition-colors">
                  Become a Partner
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Contact Coordinates */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#F2D89B] font-bold">
              Makkah Headquarters
            </h4>
            <ul className="space-y-3 text-xs text-[#DFC386] font-medium">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F2D89B] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Balad al Ameen Complex, Thuban Al Nabawi Street, Batha al Quraish — Makkah, P.O. Box 243252, Kingdom of Saudi Arabia
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F2D89B] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneClean}`}
                  className="hover:text-[#F8E6BA] transition-colors font-mono font-semibold"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F2D89B] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-[#F8E6BA] transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#F2D89B] shrink-0" />
                <a
                  href={SITE_CONFIG.contact.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F8E6BA] transition-colors"
                >
                  {SITE_CONFIG.contact.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Group Entities */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#D4B064] font-semibold">
          <div>
            © {new Date().getFullYear()} MISHKAT INTERNATIONAL · EST. 2011 · ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-2 text-[#DFC386] text-[10px] tracking-wider uppercase font-semibold">
            <span>Mishkat International</span>
            <span>•</span>
            <span>Basma al Mustaqbal</span>
            <span>•</span>
            <span>NOMO Travel Solutions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

