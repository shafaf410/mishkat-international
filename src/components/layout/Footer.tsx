import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";
import { MapPin, Phone, Mail, Globe, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#F2ECE1] text-[#172D50] border-t border-[#C5A46D]/35 relative overflow-hidden">
      {/* Subtle Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-pattern-arch opacity-40 pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-[#172D50]/12">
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
                <span className="font-serif text-2xl sm:text-[26px] tracking-wider text-[#172D50] font-medium leading-none">
                  MISHKAT
                </span>
                <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.3em] uppercase text-[#9A7B3E] font-medium mt-1">
                  INTERNATIONAL
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#435066] font-normal leading-relaxed">
              Saudi-based Hajj and Umrah Destination Management Company headquartered in Makkah al-Mukarramah, established in 2011. Serving international travel agencies with reliable ground handling across the Two Holy Cities.
            </p>

            <div className="p-3.5 bg-white/85 border border-[#C5A46D]/40 text-[11px] text-[#435066] font-normal tracking-wide leading-relaxed shadow-sm">
              <strong className="font-semibold text-[#172D50] block uppercase tracking-widest text-[10px] mb-1">
                B2B Sole Positioning
              </strong>
              We do not sell to pilgrims directly. We partner exclusively with registered travel agencies and tour operators worldwide.
            </div>
          </div>

          {/* Col 2: Services Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9A7B3E] font-semibold">
              Ground Services
            </h4>
            <ul className="space-y-2.5 text-xs text-[#3B4659] font-normal">
              <li>
                <Link href="/services/umrah-packages" className="hover:text-[#9A7B3E] transition-colors flex items-center gap-1 group">
                  <span>Umrah Packages</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#9A7B3E]" />
                </Link>
              </li>
              <li>
                <Link href="/services/visa-processing" className="hover:text-[#9A7B3E] transition-colors flex items-center gap-1 group">
                  <span>Visa Processing Support</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#9A7B3E]" />
                </Link>
              </li>
              <li>
                <Link href="/services/hotel-bookings" className="hover:text-[#9A7B3E] transition-colors flex items-center gap-1 group">
                  <span>Hotel Bookings (Pre-Blocked)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#9A7B3E]" />
                </Link>
              </li>
              <li>
                <Link href="/services/transportation" className="hover:text-[#9A7B3E] transition-colors flex items-center gap-1 group">
                  <span>Ground Transportation (Basma Fleet)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#9A7B3E]" />
                </Link>
              </li>
              <li>
                <Link href="/services/ziyarat" className="hover:text-[#9A7B3E] transition-colors flex items-center gap-1 group">
                  <span>Ziyarat Guided Tours</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#9A7B3E]" />
                </Link>
              </li>
              <li>
                <Link href="/services/group-vip" className="hover:text-[#9A7B3E] transition-colors flex items-center gap-1 group">
                  <span>Group & VIP Ground Handling</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#9A7B3E]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Destinations & Group */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9A7B3E] font-semibold">
              Ecosystem
            </h4>
            <ul className="space-y-2.5 text-xs text-[#3B4659] font-normal">
              <li>
                <Link href="/destinations/makkah" className="hover:text-[#9A7B3E] transition-colors">
                  Makkah al-Mukarramah
                </Link>
              </li>
              <li>
                <Link href="/destinations/madinah" className="hover:text-[#9A7B3E] transition-colors">
                  Madinah al-Munawwarah
                </Link>
              </li>
              <li>
                <Link href="/group" className="hover:text-[#9A7B3E] transition-colors">
                  Mishkat Group Structure
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#9A7B3E] transition-colors">
                  About Our Legacy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#9A7B3E] transition-colors">
                  Become a Partner
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Contact Coordinates */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#9A7B3E] font-semibold">
              Makkah Headquarters
            </h4>
            <ul className="space-y-3 text-xs text-[#3B4659] font-normal">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9A7B3E] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Balad al Ameen Complex, Thuban Al Nabawi Street, Batha al Quraish — Makkah, P.O. Box 243252, Kingdom of Saudi Arabia
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#9A7B3E] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneClean}`}
                  className="hover:text-[#9A7B3E] transition-colors font-mono"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9A7B3E] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-[#9A7B3E] transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#9A7B3E] shrink-0" />
                <a
                  href={SITE_CONFIG.contact.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#9A7B3E] transition-colors"
                >
                  {SITE_CONFIG.contact.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Group Entities */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#172D50]/65 font-normal">
          <div>
            © {new Date().getFullYear()} MISHKAT INTERNATIONAL · EST. 2011 · ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-2 text-[#172D50]/75 text-[10px] tracking-wider uppercase">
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

