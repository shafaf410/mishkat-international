export interface ServiceDetail {
  slug: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  heroHeadline: string;
  heroSubheadline: string;
  overview: string[];
  features: { title: string; desc: string }[];
  specifications: { label: string; value: string }[];
  operationalBenefits: string[];
  image: string;
  gallery: string[];
}

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  "umrah-packages": {
    slug: "umrah-packages",
    title: "Umrah Packages",
    subtitle: "Turnkey & Tailored B2B Itineraries",
    shortDesc:
      "Custom-built itineraries across economy, standard, and VIP tiers — inclusive of visa, accommodation, transport, meals, and ziyarat.",
    heroHeadline: "PACKAGES DESIGNED AROUND EVERY JOURNEY.",
    heroSubheadline:
      "Precision-crafted Umrah itineraries configured for international travel agencies, providing complete ground logistics without operational friction.",
    overview: [
      "Mishkat International empowers travel agents worldwide with flexible, fully coordinated Umrah packages designed to meet the exact demographic, budgetary, and comfort requirements of your pilgrim groups.",
      "Whether your agency serves premium family delegations seeking five-star Haram frontage, institutional groups requiring high-volume value accommodations, or specialized spiritual study retreats, we assemble the complete operational package under a single contract.",
      "Every package combines pre-blocked hotel reservations, guaranteed bus or private vehicle allocations through Basma al Mustaqbal, coordinated airport reception, and knowledgeable local guides.",
    ],
    features: [
      {
        title: "Tiered Package Architecture",
        desc: "Economy, Standard, Executive, and VIP tiers crafted to match your agency's target market without compromising reliability.",
      },
      {
        title: "Integrated Service Inclusions",
        desc: "Unified coordination of visa documentation, hotel check-ins, intercity transit, daily meals (buffet/catering), and Ziyarat programs.",
      },
      {
        title: "Custom Itinerary Building",
        desc: "Complete flexibility in length of stay, division of nights between Makkah and Madinah, and specialized arrival/departure routing.",
      },
      {
        title: "Dedicated Ground Lead",
        desc: "An assigned Mishkat operations officer accompanies group manifests from terminal reception to final departure.",
      },
    ],
    specifications: [
      { label: "Available Tiers", value: "Economy · Standard · Executive · VIP" },
      { label: "Typical Durations", value: "7, 10, 14, 21 Days or Custom" },
      { label: "Transit Integration", value: "Haramain High-Speed Rail or Private Coach" },
      { label: "Ground Support", value: "24/7 Multilingual Assistance" },
      { label: "Target Client", value: "B2B Travel Agencies & Tour Operators Only" },
    ],
    operationalBenefits: [
      "Eliminates multi-vendor coordination headaches for your agency staff",
      "Guaranteed price locks protect margins against seasonal spikes",
      "Seamless hotel room allocation handled prior to group arrival",
      "Immediate contingency management handled by local Makkah headquarters",
    ],
    image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop",
    ],
  },

  "visa-processing": {
    slug: "visa-processing",
    title: "Visa Processing",
    subtitle: "Official Ministry Coordination",
    shortDesc:
      "Fast, reliable visa coordination through approved channels with full documentation support for your agency.",
    heroHeadline: "RELIABLE VISA COORDINATION.",
    heroSubheadline:
      "Streamlined B2B visa support ensuring meticulous compliance with Saudi Ministry of Hajj and Umrah regulations.",
    overview: [
      "Navigating entry logistics and regulatory protocols requires rigorous precision. Mishkat International acts as your agency's authorized liaison, facilitating visa issuance coordination through licensed Saudi platforms.",
      "We provide step-by-step documentation guidance for partner agencies, pre-vetting passenger details to minimize delays and ensuring all visa files correlate directly with verified hotel and transport reservations.",
      "Important Notice: In accordance with Saudi governmental regulations, Mishkat International does not claim or guarantee automatic visa approvals. Approvals remain at the sovereign discretion of the relevant authorities; our role is professional coordination, strict documentation accuracy, and proactive status monitoring.",
    ],
    features: [
      {
        title: "Authorized Ministry Linkage",
        desc: "Direct coordination with Saudi Ministry of Hajj and Umrah platforms and authorized systems.",
      },
      {
        title: "Documentation Pre-Audit",
        desc: "Thorough verification of passport scans, photo formats, and pilgrim manifests before formal submission to avoid rejections.",
      },
      {
        title: "Agency Status Updates",
        desc: "Real-time communication and batch reporting provided via our NOMO tech back-office.",
      },
      {
        title: "Regulatory Compliance",
        desc: "Continuous updates regarding new Kingdom visa policies, Nusuk regulations, and transit requirements.",
      },
    ],
    specifications: [
      { label: "Visa Types Handled", value: "Umrah Visa Coordination & Tourist eVisa Support" },
      { label: "Submission Channels", value: "Official Authorized Saudi Portals" },
      { label: "Coordination Turnaround", value: "Fast-Track Documentation Audits" },
      { label: "Back-Office Hub", value: "NOMO Travel Solutions 24/7 Desk" },
      { label: "Compliance Notice", value: "Issuance subject to Saudi governmental authority" },
    ],
    operationalBenefits: [
      "Zero paperwork guesswork for your travel agency booking clerks",
      "Fast error detection and manifest cleaning prior to final filing",
      "Integrated synchronization with confirmed room blocks and ground transport",
      "Regular policy advisory briefs sent directly to your agency operations team",
    ],
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    ],
  },

  "hotel-bookings": {
    slug: "hotel-bookings",
    title: "Hotel Bookings",
    subtitle: "Makkah & Madinah Inventory",
    shortDesc:
      "Pre-blocked inventory across categories — from Haram-adjacent towers to value-tier properties in Aziziyah, Misfalah and Markaziyah.",
    heroHeadline: "ACCOMMODATION ACROSS THE TWO HOLY CITIES.",
    heroSubheadline:
      "Direct B2B contracted room blocks ensuring prime locations, guaranteed allocations, and transparent seasonal pricing.",
    overview: [
      "Securing consistent, verified hotel allocations in Makkah and Madinah during high-demand seasons is one of the greatest challenges international travel agencies face. Mishkat International solves this through pre-purchased hotel inventory.",
      "We negotiate and secure significant room commitments well in advance directly with premier hospitality groups and trusted local operators, bypassing secondary brokers and eliminating volatile mid-season rate hikes.",
      "Our portfolio spans five-star towers overlooking the Holy Kaaba, premium Markaziyah properties just steps from the Prophet's Mosque in Madinah, and high-capacity value properties in Aziziyah and Misfalah equipped with shuttle logistics.",
    ],
    features: [
      {
        title: "Pre-Purchased Room Blocks",
        desc: "Guaranteed inventory secured months ahead of Ramadan and the Hajj season, preventing agency stock shortages.",
      },
      {
        title: "Multi-Zone Geographical Choice",
        desc: "Options ranging from immediate Haram plaza frontage to cost-effective satellite properties in Aziziyah and Misfalah.",
      },
      {
        title: "Direct Hotel Contracts",
        desc: "Zero intermediate broker layers mean competitive net B2B rates and clear booking voucher confirmation.",
      },
      {
        title: "On-Site Check-In Assistance",
        desc: "Mishkat field personnel assist group leaders at hotel receptions for swift room distribution and key handover.",
      },
    ],
    specifications: [
      { label: "Makkah Locations", value: "Haram Plazas, Clock Towers, Aziziyah, Misfalah" },
      { label: "Madinah Locations", value: "Markaziyah Ring (Northern, Central & Southern)" },
      { label: "Property Categories", value: "5-Star Luxury, 4-Star Premium, 3-Star & Value" },
      { label: "Meal Plan Options", value: "Room Only (RO), Bed & Breakfast (BB), Full Board (FB)" },
      { label: "B2B Contracting", value: "Direct Pre-Allocated Room Blocks" },
    ],
    operationalBenefits: [
      "Confidence in guaranteed room allocations during peak Islamic calendar dates",
      "Accurate room typology matching: Double, Triple, Quad, and Executive Suites",
      "Direct group check-in facilitation by Mishkat staff stationed at hotel lobbies",
      "Transparent cancellation and modification terms tailored for agencies",
    ],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200&auto=format&fit=crop",
    ],
  },

  "transportation": {
    slug: "transportation",
    title: "Ground Transportation",
    subtitle: "Operated by Basma al Mustaqbal",
    shortDesc:
      "Operated by Basma al Mustaqbal — airport meet & assist, intercity transfers, and dedicated vehicles for VIP groups.",
    heroHeadline: "EVERY TRANSFER. COORDINATED WITH CARE.",
    heroSubheadline:
      "An owned and operated transport division delivering punctual, comfortable, and rigorously maintained coach and private logistics.",
    overview: [
      "Ground transportation failures can instantly disrupt an otherwise perfect pilgrimage. Mishkat International maintains operational control of transit through our group company, Basma al Mustaqbal.",
      "By owning and managing our fleet rather than relying on unvetted spot-market hires, we guarantee punctuality, cleanliness, experienced drivers, and continuous GPS dispatch tracking.",
      "From King Abdulaziz International Airport in Jeddah and Prince Mohammad bin Abdulaziz Airport in Madinah to intercity journeys along modern Saudi highway corridors, we handle transfers with dignity and care.",
    ],
    features: [
      {
        title: "Modern Vehicle Fleet",
        desc: "High-spec 49/50-seater tourist coaches, luxury 25-seater Coaster buses, GMC Yukon SUVs, and VIP vans.",
      },
      {
        title: "Airport Meet & Assist",
        desc: "Uniformed Mishkat & Basma staff greet arriving groups at customs exits, coordinate baggage, and escort to waiting vehicles.",
      },
      {
        title: "Intercity Highway Transfers",
        desc: "Direct, air-conditioned journeys connecting Jeddah, Makkah, and Madinah with planned rest stops and water provision.",
      },
      {
        title: "Trained Professional Drivers",
        desc: "Experienced, licensed chauffeurs knowledgeable in Saudi traffic patterns, pilgrimage security regulations, and hospitality.",
      },
    ],
    specifications: [
      { label: "Fleet Operator", value: "Basma al Mustaqbal (Group Company)" },
      { label: "Vehicle Categories", value: "Luxury Coaches (49-50 Seats), VIP SUVs, Executive Vans" },
      { label: "Service Routes", value: "Jeddah Airport, Makkah, Madinah, Yanbu, Badr, Taif" },
      { label: "Vehicle Amenities", value: "Climate Control, PA Audio, Luggage Compartments, Sanitization" },
      { label: "Tracking System", value: "Central Dispatch & Flight Synchronization" },
    ],
    operationalBenefits: [
      "Eliminates stranded passengers with proactive flight arrival monitoring",
      "Direct driver communication via central dispatch prevents miscommunication",
      "Strict vehicle inspection schedules guarantee safety and operational readiness",
      "VIP private transfers available on-demand for executive agency clients",
    ],
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1557223562-6c77ef16210f?q=80&w=1200&auto=format&fit=crop",
    ],
  },

  "ziyarat": {
    slug: "ziyarat",
    title: "Ziyarat Tours",
    subtitle: "Historical & Spiritual Heritage",
    shortDesc:
      "Guided historical and spiritual site visits in Makkah and Madinah, led by knowledgeable, experienced guides.",
    heroHeadline: "DISCOVER THE HISTORY OF THE TWO HOLY CITIES.",
    heroSubheadline:
      "Deeply enriching educational visits connecting pilgrims with the monumental Islamic landmarks of Makkah and Madinah.",
    overview: [
      "A pilgrimage is deeply enriched when travellers understand the profound history of the sites they walk upon. Mishkat International coordinates respectful, comprehensive Ziyarat excursions conducted in modern air-conditioned transport.",
      "Our tours are conducted by knowledgeable, courteous guides who provide historical context in the language of your pilgrims, adhering strictly to local Saudi heritage and safety guidelines.",
      "In Makkah, visits include Jabal al-Nour (Cave of Hira view), Jabal Thawr, Mina, Muzdalifah, and Arafat. In Madinah, programs cover Mount Uhud, the Archers' Hill, the Uhud Martyrs Cemetery, Masjid Quba, and Masjid al-Qiblatain.",
    ],
    features: [
      {
        title: "Makkah Sacred Sites",
        desc: "Coordinated routes taking pilgrims through Mina, Arafat, Muzdalifah, Jabal Thawr, and the base of Jabal al-Nour.",
      },
      {
        title: "Madinah Heritage Circuit",
        desc: "Visits to Masjid Quba (first mosque in Islam), Mount Uhud battlefield, the Seven Mosques (Khandaq), and Masjid al-Qiblatain.",
      },
      {
        title: "Multilingual Commentary",
        desc: "Knowledgeable tour leaders speaking Arabic, English, Urdu, Turkish, Indonesian, or Bengali as requested.",
      },
      {
        title: "Comfortable Group Transit",
        desc: "Coordinated round-trip transport directly from hotel lobbies avoiding chaotic street hailing.",
      },
    ],
    specifications: [
      { label: "Makkah Program", value: "Jabal al-Nour, Jabal Thawr, Mina, Muzdalifah, Arafat" },
      { label: "Madinah Program", value: "Masjid Quba, Mount Uhud, Qiblatain, Khandaq" },
      { label: "Tour Duration", value: "Approx. 3 to 4 Hours per City Circuit" },
      { label: "Guide Languages", value: "Arabic, English, Urdu, Hindi, Bengali, Turkish" },
      { label: "Group Accommodations", value: "Private VIP Vans to Full 50-Seat Coach Excursions" },
    ],
    operationalBenefits: [
      "Structured schedule ensures pilgrims return in time for congregational prayers",
      "Pre-vetted guides ensure accurate, respectful, and compliant commentary",
      "Smooth parking and crowd navigation handled by experienced local chauffeurs",
      "Enhances your agency's client reviews and customer satisfaction ratings",
    ],
    image: "https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1200&auto=format&fit=crop",
    ],
  },

  "group-vip": {
    slug: "group-vip",
    title: "Group & VIP Services",
    subtitle: "Bespoke Delegations & Dignitaries",
    shortDesc:
      "Tailored handling for premium travellers, large delegations, corporate groups, and high-profile clients.",
    heroHeadline: "PERSONALISED HANDLING. FOR EVERY GROUP.",
    heroSubheadline:
      "Discreet, white-glove ground management for dignitaries, corporate incentive programs, and large chartered delegations.",
    overview: [
      "Large-scale group movements and high-profile delegations require specialized operational vigilance. Mishkat International possesses the leadership bandwidth and infrastructure to handle complex itineraries with complete discretion.",
      "From high-volume community charters comprising hundreds of pilgrims requiring coordinated bus convoys and private dining halls, to royal and executive VIP clients demanding private airport lounge clearance and chauffeur services, we deliver precision.",
      "Each VIP or large-scale contract is assigned a Senior Operations Director in Makkah who oversees logistics around the clock, providing real-time agency reporting and zero-delay execution.",
    ],
    features: [
      {
        title: "Executive Chauffeur Logistics",
        desc: "Dedicated GMC Yukon Denali, Cadillac Escalade, or Mercedes V-Class vehicles with private drivers at full disposal.",
      },
      {
        title: "Haram-Frontage Presidential Suites",
        desc: "Priority allocation of multi-bedroom executive suites and panoramic Kaaba-view accommodations in Clock Tower complexes.",
      },
      {
        title: "Private Airport Fast-Track",
        desc: "Expedited terminal handling, VIP lounge coordination, and immediate baggage transport directly to suite quarters.",
      },
      {
        title: "Dedicated Operations Director",
        desc: "A senior Mishkat executive directly attached to your agency's account to oversee every itinerary nuance.",
      },
    ],
    specifications: [
      { label: "Target Profiles", value: "Dignitaries, Corporate Incentives, Charter Delegations" },
      { label: "Fleet Support", value: "Dedicated Luxury SUVs & Executive VIP Sprinters" },
      { label: "Accommodation Focus", value: "5-Star Royal & Presidential Suites, Private Floors" },
      { label: "Operational Model", value: "Dedicated Senior Officer & White-Glove Protocol" },
      { label: "Discretion Level", value: "High Confidentiality & Bespoke Service Delivery" },
    ],
    operationalBenefits: [
      "Protects your agency's high-net-worth relationships with flawless execution",
      "Immediate flexibility for last-minute itinerary amendments and private requests",
      "Seamless coordination between Jeddah private aviation terminals and Makkah suites",
      "Comprehensive daily briefing logs delivered to agency executive teams",
    ],
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
    ],
  },
};

