"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Button from "../ui/Button";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-navy-950/95 backdrop-blur-md py-3.5 border-b border-gold/20 shadow-xl"
            : "bg-gradient-to-b from-navy-950/80 via-navy-950/30 to-transparent py-5 sm:py-6"
        )}
      >
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 overflow-hidden rounded-md border border-gold/50 shadow-md transition-transform duration-300 group-hover:scale-105 bg-[#011F50]">
              <Image
                src="/images/mishkat-arch-emblem.png"
                alt="Mishkat International Architectural Arch Emblem"
                fill
                unoptimized
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl tracking-wider text-cream font-medium group-hover:text-gold transition-colors leading-tight">
                MISHKAT
              </span>
              <span className="text-[9px] font-sans tracking-[0.28em] uppercase text-gold font-light mt-0.5">
                INTERNATIONAL
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.submenu) {
                return (
                  <div
                    key={item.label}
                    className="relative group"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-1.5 py-2 text-xs font-sans uppercase tracking-[0.2em] transition-colors duration-200 relative",
                        isActive ? "text-gold font-semibold" : "text-cream/85 hover:text-gold"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:rotate-180" />
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold" />
                      )}
                    </Link>

                    {/* Luxury Submenu Dropdown */}
                    <div
                      className={cn(
                        "absolute top-full left-1/2 -translate-x-1/2 pt-3 w-80 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto",
                        activeDropdown === item.label
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 -translate-y-2 pointer-events-none"
                      )}
                    >
                      <div className="bg-navy-950/98 backdrop-blur-md border border-gold/30 shadow-2xl p-3 space-y-1">
                        {item.submenu.map((sub) => {
                          const isSubActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={cn(
                                "block p-2.5 transition-colors group/item",
                                isSubActive
                                  ? "bg-navy-800 text-gold"
                                  : "hover:bg-navy-900 text-cream/90 hover:text-gold"
                              )}
                            >
                              <div className="text-xs font-medium tracking-wide flex items-center justify-between">
                                <span>{sub.label}</span>
                                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 transition-opacity text-gold" />
                              </div>
                              <p className="text-[10px] text-cream/50 mt-0.5 line-clamp-1 font-light">
                                {sub.desc}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-2 text-xs font-sans uppercase tracking-[0.2em] transition-colors duration-200",
                    isActive ? "text-gold font-semibold" : "text-cream/85 hover:text-gold"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button & Mobile Trigger */}
          <div className="flex items-center gap-4">
            <Button
              href="/contact"
              variant="gold"
              size="sm"
              showArrow
              className="hidden sm:inline-flex"
            >
              Become a Partner
            </Button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Navigation Menu"
              className="lg:hidden p-2 text-cream hover:text-gold focus:outline-none"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Minimal Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-navy-950 flex flex-col justify-between p-6 sm:p-10 transition-all duration-500 lg:hidden overflow-y-auto pt-24",
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-8"
        )}
      >
        <div className="space-y-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-mono">
            Navigation Menu · Mishkat International
          </p>

          <nav className="flex flex-col space-y-4">
            {NAV_LINKS.map((item, idx) => (
              <div key={item.label} className="border-b border-cream/10 pb-3">
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl text-cream hover:text-gold transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans text-gold">0{idx + 1}</span>
                </Link>

                {item.submenu && (
                  <div className="mt-3 pl-4 space-y-2 border-l border-gold/30">
                    {item.submenu.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-xs uppercase tracking-wider text-cream/70 hover:text-gold py-1"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="pt-8 space-y-4 border-t border-cream/10">
          <Button
            href="/contact"
            variant="gold"
            size="md"
            showArrow
            className="w-full"
            onClick={() => setMobileMenuOpen(false)}
          >
            Start a Partnership Enquiry
          </Button>

          <div className="text-[11px] text-cream/60 space-y-1">
            <p>Makkah Operations: {SITE_CONFIG.contact.phone}</p>
            <p>Direct B2B Desk: {SITE_CONFIG.contact.email}</p>
          </div>
        </div>
      </div>
    </>
  );
}

