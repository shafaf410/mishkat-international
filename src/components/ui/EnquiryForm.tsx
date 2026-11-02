"use client";

import { useState } from "react";
import { Check, Loader2, AlertCircle, ShieldCheck } from "lucide-react";
import Button from "./Button";

const SERVICE_OPTIONS = [
  "Umrah Packages (Custom Tiers)",
  "Umrah Visa Coordination",
  "Hotel Bookings (Makkah & Madinah)",
  "Ground Transportation (Basma Fleet)",
  "Ziyarat Guided Tours",
  "Group & VIP Ground Handling",
];

const DESTINATION_OPTIONS = [
  "Both Makkah & Madinah (Standard Full Circuit)",
  "Makkah al-Mukarramah Only",
  "Madinah al-Munawwarah Only",
  "Extended Regional Itinerary (incl. Taif / Jeddah)",
];

const PILGRIM_RANGE_OPTIONS = [
  "Individual VIP Family (1 - 9 Pilgrims)",
  "Small Delegation (10 - 45 Pilgrims / 1 Coach)",
  "Medium Group (46 - 150 Pilgrims / 2-3 Coaches)",
  "Large Chartered Movement (150 - 500+ Pilgrims)",
  "Full Season Agency Allocation (1,000+ Annual Pilgrims)",
];

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    agencyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    country: "",
    pilgrimsCount: PILGRIM_RANGE_OPTIONS[1],
    destination: DESTINATION_OPTIONS[0],
    travelDates: "",
    requiredServices: [
      "Hotel Bookings (Makkah & Madinah)",
      "Ground Transportation (Basma Fleet)",
    ],
    additionalRequirements: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => {
      const exists = prev.requiredServices.includes(service);
      return {
        ...prev,
        requiredServices: exists
          ? prev.requiredServices.filter((s) => s !== service)
          : [...prev.requiredServices, service],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Front-end validation
    if (!formData.agencyName.trim()) {
      setError("Please specify your Agency / Company Name.");
      return;
    }
    if (!formData.contactPerson.trim()) {
      setError("Please specify the Contact Person's Name.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setError("Please enter a valid business email address.");
      return;
    }
    if (!formData.phone.trim()) {
      setError("Please enter your Phone or WhatsApp number.");
      return;
    }
    if (!formData.country.trim()) {
      setError("Please enter your Country of Operation.");
      return;
    }
    if (formData.requiredServices.length === 0) {
      setError("Please select at least one required ground-handling service.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit enquiry. Please try again.");
      }

      setSuccessData({
        referenceId: data.referenceId,
        message: data.message,
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Network error. Please try again or email us directly at sahanoon@mishkatint.com.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (successData) {
    return (
      <div className="bg-navy-900 border border-gold/40 p-8 md:p-12 text-cream text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold mx-auto flex items-center justify-center text-gold">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-gold">Partnership Enquiry Submitted</p>
          <h3 className="font-serif text-3xl md:text-4xl text-cream font-light">
            Welcome to Mishkat International
          </h3>
          <div className="inline-block px-4 py-1.5 bg-navy-800 border border-gold/30 text-xs font-mono text-gold mt-2">
            REFERENCE: {successData.referenceId}
          </div>
        </div>
        <p className="text-cream/80 max-w-xl mx-auto leading-relaxed text-sm md:text-base">
          {successData.message}
        </p>
        <div className="pt-4 border-t border-cream/10 text-xs text-cream/60 flex flex-col sm:flex-row justify-center items-center gap-4">
          <span>Head Office: +966 12 565 8614</span>
          <span>•</span>
          <span>Direct Desk: sahanoon@mishkatint.com</span>
        </div>
        <div className="pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSuccessData(null);
              setFormData({
                agencyName: "",
                contactPerson: "",
                email: "",
                phone: "",
                country: "",
                pilgrimsCount: PILGRIM_RANGE_OPTIONS[1],
                destination: DESTINATION_OPTIONS[0],
                travelDates: "",
                requiredServices: [
                  "Hotel Bookings (Makkah & Madinah)",
                  "Ground Transportation (Basma Fleet)",
                ],
                additionalRequirements: "",
              });
            }}
          >
            Submit Another Agency Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-navy-900/95 border border-gold/25 p-6 sm:p-10 md:p-12 text-cream shadow-2xl relative"
    >
      <div className="space-y-2 mb-8 border-b border-cream/10 pb-6">
        <span className="text-[11px] font-sans font-semibold tracking-widest uppercase text-gold">
          B2B Ground Handling Partner Application
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-light text-cream">
          Start a Confidential Partnership Enquiry
        </h3>
        <p className="text-xs sm:text-sm text-cream/70 font-light">
          For travel agencies, tour operators, and group organizers worldwide. All inquiries receive direct response from Makkah operations within 24 hours.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-950/80 border border-red-500/50 rounded-none flex items-start gap-3 text-red-200 text-xs sm:text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-400 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Agency Name */}
        <div className="space-y-2">
          <label className="block text-[11px] uppercase tracking-wider text-cream/80 font-medium">
            Agency / Company Name <span className="text-gold">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Al-Noor Travel Ltd."
            value={formData.agencyName}
            onChange={(e) =>
              setFormData({ ...formData, agencyName: e.target.value })
            }
            className="w-full bg-navy-950/70 border border-cream/20 px-4 py-3 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors"
          />
        </div>

        {/* Contact Person */}
        <div className="space-y-2">
          <label className="block text-[11px] uppercase tracking-wider text-cream/80 font-medium">
            Contact Person & Title <span className="text-gold">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Tariq Mansoor, Managing Director"
            value={formData.contactPerson}
            onChange={(e) =>
              setFormData({ ...formData, contactPerson: e.target.value })
            }
            className="w-full bg-navy-950/70 border border-cream/20 px-4 py-3 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors"
          />
        </div>

        {/* Business Email */}
        <div className="space-y-2">
          <label className="block text-[11px] uppercase tracking-wider text-cream/80 font-medium">
            Business Email <span className="text-gold">*</span>
          </label>
          <input
            type="email"
            required
            placeholder="director@agency.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full bg-navy-950/70 border border-cream/20 px-4 py-3 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors"
          />
        </div>

        {/* Phone / WhatsApp */}
        <div className="space-y-2">
          <label className="block text-[11px] uppercase tracking-wider text-cream/80 font-medium">
            Phone / WhatsApp (with Country Code) <span className="text-gold">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="+44 7911 123456"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            className="w-full bg-navy-950/70 border border-cream/20 px-4 py-3 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors"
          />
        </div>

        {/* Country */}
        <div className="space-y-2">
          <label className="block text-[11px] uppercase tracking-wider text-cream/80 font-medium">
            Country of Agency Operation <span className="text-gold">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. United Kingdom, India, Malaysia, USA"
            value={formData.country}
            onChange={(e) =>
              setFormData({ ...formData, country: e.target.value })
            }
            className="w-full bg-navy-950/70 border border-cream/20 px-4 py-3 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors"
          />
        </div>

        {/* Number of Pilgrims */}
        <div className="space-y-2">
          <label className="block text-[11px] uppercase tracking-wider text-cream/80 font-medium">
            Expected Group Volume
          </label>
          <select
            value={formData.pilgrimsCount}
            onChange={(e) =>
              setFormData({ ...formData, pilgrimsCount: e.target.value })
            }
            className="w-full bg-navy-950/70 border border-cream/20 px-4 py-3 text-sm text-cream focus:outline-none focus:border-gold transition-colors"
          >
            {PILGRIM_RANGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-navy-950 text-cream">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Destination */}
        <div className="space-y-2">
          <label className="block text-[11px] uppercase tracking-wider text-cream/80 font-medium">
            Primary Target Destination
          </label>
          <select
            value={formData.destination}
            onChange={(e) =>
              setFormData({ ...formData, destination: e.target.value })
            }
            className="w-full bg-navy-950/70 border border-cream/20 px-4 py-3 text-sm text-cream focus:outline-none focus:border-gold transition-colors"
          >
            {DESTINATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-navy-950 text-cream">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Travel Dates */}
        <div className="space-y-2">
          <label className="block text-[11px] uppercase tracking-wider text-cream/80 font-medium">
            Intended Travel Dates / Season
          </label>
          <input
            type="text"
            placeholder="e.g. Ramadan 1447, Nov 2026, or Annual Series"
            value={formData.travelDates}
            onChange={(e) =>
              setFormData({ ...formData, travelDates: e.target.value })
            }
            className="w-full bg-navy-950/70 border border-cream/20 px-4 py-3 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors"
          />
        </div>
      </div>

      {/* Required Services Checkboxes */}
      <div className="mb-6 space-y-3">
        <label className="block text-[11px] uppercase tracking-wider text-cream/80 font-medium">
          Required Ground Services <span className="text-gold">* (Select all that apply)</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SERVICE_OPTIONS.map((service) => {
            const isChecked = formData.requiredServices.includes(service);
            return (
              <button
                type="button"
                key={service}
                onClick={() => handleServiceToggle(service)}
                className={`flex items-center gap-3 p-3 text-left border transition-all text-xs ${
                  isChecked
                    ? "bg-gold/15 border-gold text-cream"
                    : "bg-navy-950/40 border-cream/15 text-cream/70 hover:border-cream/40"
                }`}
              >
                <div
                  className={`w-4 h-4 border flex items-center justify-center shrink-0 ${
                    isChecked ? "bg-gold border-gold text-navy-950" : "border-cream/30"
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <span className="leading-tight">{service}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Additional Requirements */}
      <div className="mb-8 space-y-2">
        <label className="block text-[11px] uppercase tracking-wider text-cream/80 font-medium">
          Additional Requirements, Specific Hotel Preferences or Notes
        </label>
        <textarea
          rows={4}
          placeholder="Include details such as preferred hotel proximity (e.g. Clock Tower, Aziziyah shuttle, Markaziyah North), private bus requirements, catering desires, or VIP protocols..."
          value={formData.additionalRequirements}
          onChange={(e) =>
            setFormData({
              ...formData,
              additionalRequirements: e.target.value,
            })
          }
          className="w-full bg-navy-950/70 border border-cream/20 p-4 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold transition-colors resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-cream/10">
        <p className="text-[11px] text-cream/60 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
          <span>Strict B2B confidentiality. We never solicit or market directly to agency pilgrims.</span>
        </p>

        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={loading}
          className="w-full sm:w-auto"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Transmitting to Makkah...</span>
            </span>
          ) : (
            "Submit Partnership Enquiry"
          )}
        </Button>
      </div>
    </form>
  );
}
