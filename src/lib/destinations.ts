export interface DestinationDetail {
  slug: string;
  name: string;
  arabicName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  overview: string[];
  zones: {
    name: string;
    description: string;
    category: string;
    highlights: string[];
  }[];
  groundOperations: {
    title: string;
    desc: string;
  }[];
  gallery: {
    url: string;
    caption: string;
  }[];
  stats: { label: string; value: string }[];
}

export const DESTINATIONS_DATA: Record<string, DestinationDetail> = {
  makkah: {
    slug: "makkah",
    name: "Makkah al-Mukarramah",
    arabicName: "مكة المكرمة",
    tagline: "The Blessed Sanctuary · Head Office of Mishkat International",
    heroHeadline: "MAKKAH AL-MUKARRAMAH.",
    heroSubheadline: "YOUR STAY, CLOSER TO THE HARAM.",
    overview: [
      "Makkah al-Mukarramah is the spiritual heartbeat of the Islamic world and the operational home of Mishkat International. Headquartered here since 2011, our physical presence in the city gives partner travel agencies unmatched frontline reliability.",
      "Our Makkah operations focus on curated hotel inventory across distinct accommodation zones — from premier towers directly on the Haram courtyards with panoramic Kaaba views to high-capacity value properties in Aziziyah and Misfalah.",
      "With permanent ground operations staff stationed within walking distance of the central Haram plaza, we manage arrivals from Jeddah Airport, group room distributions, baggage transfers, and scheduled Ziyarat departures with continuous operational supervision.",
    ],
    zones: [
      {
        name: "Haram-Adjacent Towers",
        category: "Luxury & Executive Tier (0 - 250m)",
        description:
          "Prestigious properties located within the Abraj Al Bait (Clock Tower) complex and adjacent northern and southern Haram plazas. Direct audio connection to the Haram prayer calls and covered concourse access.",
        highlights: [
          "Direct Kaaba & Haram view room categories",
          "Private elevator access to prayer floors",
          "Executive dining lounges and VIP concierges",
          "Seamless check-in support by Mishkat coordinators",
        ],
      },
      {
        name: "Aziziyah Sector",
        category: "Group & High-Capacity Value Tier",
        description:
          "Strategic accommodation zone favored for large-scale Umrah groups and Hajj delegation camps. Offers expansive room configurations, on-site dining halls, and coordinated 24/7 bus transit links.",
        highlights: [
          "High-volume room blocks for chartered groups",
          "Dedicated coach parking bays for group departures",
          "Full catering and international buffet facilities",
          "Basma al Mustaqbal scheduled shuttles to Haram terminals",
        ],
      },
      {
        name: "Misfalah & Southern District",
        category: "Mid-Tier & Cost-Effective Stays",
        description:
          "A bustling, traditional hospitality district positioned south of the Holy Mosque, offering excellent mid-tier comfort, walking proximity to prayer areas, and vibrant community amenities.",
        highlights: [
          "Balanced pricing ideal for family retail packages",
          "Multi-bed rooming (Double, Triple, Quad)",
          "Established relationship with certified hotel operators",
          "On-site Mishkat field supervision during peak seasons",
        ],
      },
    ],
    groundOperations: [
      {
        title: "Stationed Plaza Coordinators",
        desc: "Mishkat field officers stationed around key Haram gates to assist agency group leaders with prayer movements and meeting points.",
      },
      {
        title: "Dedicated Jeddah Corridor Fleet",
        desc: "Continuous coach transit along the King Abdulaziz highway connecting King Abdulaziz International Airport (JED) directly to Makkah hotels.",
      },
      {
        title: "Full Makkah Ziyarat Program",
        desc: "Organized visits to Jabal al-Nour (Hira), Jabal Thawr, Mina, Muzdalifah, and Mount Arafat with experienced multilingual guides.",
      },
      {
        title: "Baggage & Porterage Management",
        desc: "Systematic sorting and delivery of group luggage from terminal baggage claims directly to pilgrims' hotel room doors.",
      },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1600&auto=format&fit=crop",
        caption: "Masjid al-Haram & the Kaaba at Golden Hour",
      },
      {
        url: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=1200&auto=format&fit=crop",
        caption: "Pilgrims in circumambulation around the Holy Kaaba",
      },
      {
        url: "/images/makkah-clock-tower.jpg",
        caption: "Abraj Al Bait Clock Tower illuminated over the sanctuary",
      },
      {
        url: "https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?q=80&w=1200&auto=format&fit=crop",
        caption: "The majestic desert topography and spiritual sites of Makkah",
      },
    ],
    stats: [
      { label: "Mishkat Headquarters", value: "Batha al Quraish" },
      { label: "Established In", value: "2011" },
      { label: "Ground Assistance", value: "24/7 Boots on Ground" },
      { label: "Airport Transit", value: "Jeddah (JED) ~ 75 Mins" },
    ],
  },

  madinah: {
    slug: "madinah",
    name: "Madinah al-Munawwarah",
    arabicName: "المدينة المنورة",
    tagline: "The City of the Prophet ﷺ · Markaziyah Accommodations",
    heroHeadline: "MADINAH AL-MUNAWWARAH.",
    heroSubheadline: "A COMFORTABLE STAY IN THE BLESSED CITY.",
    overview: [
      "Madinah al-Munawwarah is renowned for its tranquil serenity and spiritual warmth. Mishkat International coordinates complete ground management in Madinah, anchored by pre-blocked hotel inventory in the Markaziyah ring surrounding Masjid an-Nabawi.",
      "Our deep familiarity with Madinah's municipal regulations, prayer courtyards, Rawdah Sharif appointment protocols, and intercity transit hubs guarantees your agency's pilgrims a deeply peaceful and organized stay.",
      "From seamless reception at Prince Mohammad bin Abdulaziz Airport (MED) or the Madinah Haramain High-Speed Rail Station to curated historical Ziyarat journeys across Mount Uhud and Masjid Quba, every moment is managed with utmost dignity.",
    ],
    zones: [
      {
        name: "Northern Markaziyah",
        category: "Luxury Frontage to Prophet's Mosque",
        description:
          "The most sought-after sector in Madinah, directly fronting the northern courtyards of Masjid an-Nabawi with immediate pedestrian access for men and women.",
        highlights: [
          "Direct step-out access onto marble prayer courtyards",
          "Close proximity to the ladies' Rawdah entrance gates",
          "World-class international five-star hospitality standards",
          "Dedicated baggage and check-in support",
        ],
      },
      {
        name: "Central & Western Markaziyah",
        category: "Premium & Executive Stays",
        description:
          "Conveniently situated adjacent to the modern plazas, surrounded by date markets, dining, and tranquil pedestrian arcades.",
        highlights: [
          "Short, flat walk directly to the mosque perimeter",
          "Spacious suites and family interconnecting rooms",
          "Excellent breakfast buffets tailored for international guests",
          "Pre-allocated room keys arranged prior to arrival",
        ],
      },
      {
        name: "Southern Markaziyah",
        category: "High-Capacity Value Inventory",
        description:
          "Positioned near the Quba avenue walkway and southern courtyards, ideal for large agency charter groups requiring high quality with favorable group economies.",
        highlights: [
          "Large rooming capacity for full coach groups",
          "Dedicated coach loading and drop-off zones",
          "Full buffet catering with international cuisines",
          "Dedicated Mishkat hospitality officer on premises",
        ],
      },
    ],
    groundOperations: [
      {
        title: "Markaziyah Room Locks",
        desc: "Pre-blocked room allocations secured months in advance to shield agencies from peak seasonal scarcity.",
      },
      {
        title: "Airport & Haramain Station Reception",
        desc: "Meet and assist teams stationed at both Prince Mohammad bin Abdulaziz International Airport (MED) and Madinah High-Speed Rail Station.",
      },
      {
        title: "Historical Madinah Ziyarat",
        desc: "Curated, peaceful group coach visits to Masjid Quba, Mount Uhud and Martyrs Cemetery, and the Seven Mosques.",
      },
      {
        title: "Rawdah Permit Advisory",
        desc: "Guidance on Nusuk scheduling protocols to assist agency tour leaders in booking Rawdah visits smoothly.",
      },
    ],
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1600&auto=format&fit=crop",
        caption: "Masjid an-Nabawi Courtyards and Shaded Umbrellas",
      },
      {
        url: "/images/dest-madinah-nabawi.jpg",
        caption: "The Blessed Green Dome and Minarets of the Prophet's Mosque",
      },
      {
        url: "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1200&auto=format&fit=crop",
        caption: "Mount Uhud and the historic battlegrounds",
      },
      {
        url: "https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?q=80&w=1200&auto=format&fit=crop",
        caption: "Masjid Quba — the first mosque founded in Islamic history",
      },
    ],
    stats: [
      { label: "Prime Inventory", value: "Markaziyah Ring" },
      { label: "Proximity to Courtyard", value: "Walking Distance" },
      { label: "Airport Transit", value: "Madinah (MED) ~ 25 Mins" },
      { label: "Train Connection", value: "Haramain ~ 2 Hrs 20 Mins to Makkah" },
    ],
  },
  jeddah: {
    slug: "jeddah",
    name: "Jeddah",
    arabicName: "جدة",
    tagline: "Gateway to the Two Holy Cities · Red Sea Corniche & Historic Al-Balad",
    heroHeadline: "JEDDAH.",
    heroSubheadline: "RED SEA GATEWAY TO MAKKAH.",
    overview: [
      "Jeddah is the primary international arrival gateway for pilgrims travelling to Makkah al-Mukarramah via King Abdulaziz International Airport (JED) and the Haramain High-Speed Railway.",
      "Mishkat International operates 24/7 airport meet-and-greet desks at JED, seamless Basma al Mustaqbal coach and VIP transfers to Makkah, and curated Corniche and Al-Balad hotel extensions for transit and leisure stays.",
    ],
    zones: [
      {
        name: "Jeddah Corniche & Waterfront",
        category: "5-Star Coastal & Transit Tier",
        description:
          "Luxury Red Sea resorts and waterfront hotels ideal for post-Umrah relaxation, VIP delegations, and coastal extensions.",
        highlights: [
          "Panoramic Red Sea & King Fahd's Fountain views",
          "Close to Al-Rahmah Floating Mosque",
          "Private family & VIP lounge arrangements",
        ],
      },
      {
        name: "Al-Balad & Central Jeddah",
        category: "Heritage & Airport Convenience Tier",
        description:
          "Historic UNESCO-listed Al-Balad district stays and convenient airport-corridor hotels for short transit groups.",
        highlights: [
          "Guided Al-Balad historic architecture walks",
          "15–25 min transfers from JED Terminal 1 & Hajj Terminal",
          "Direct Haramain High-Speed Rail station access",
        ],
      },
    ],
    groundOperations: [
      {
        title: "JED Airport 24/7 Reception",
        desc: "Permanent Mishkat frontline coordinators at Terminal 1, North Terminal, and Hajj Terminal assisting arrivals, luggage, and visa clearance.",
      },
      {
        title: "Makkah & Haramain Transfers",
        desc: "Immediate Basma al Mustaqbal coach dispatches and private sedans linking Jeddah directly to Makkah hotels in ~75 minutes.",
      },
    ],
    gallery: [
      { url: "/images/destinations/jeddah.jpg", caption: "Jeddah Red Sea Corniche & Waterfront Skyline" },
    ],
    stats: [
      { label: "Airport Code", value: "JED (King Abdulaziz Intl)" },
      { label: "Transit to Makkah", value: "~75 Mins Express Highway" },
      { label: "High-Speed Rail", value: "Haramain ~ 55 Mins to Makkah" },
      { label: "Operations", value: "24/7 Airport Meet & Greet" },
    ],
  },
  riyadh: {
    slug: "riyadh",
    name: "Riyadh",
    arabicName: "الرياض",
    tagline: "The Capital Hub · Diplomatic, Corporate & Stopover Gateways",
    heroHeadline: "RIYADH.",
    heroSubheadline: "KINGDOM CAPITAL & EXECUTIVE GATEWAY.",
    overview: [
      "Riyadh serves as Saudi Arabia's diplomatic, commercial, and international aviation hub, welcoming delegations, corporate groups, and Umrah-plus stopover itineraries.",
      "Mishkat International coordinates executive hotel blocks across Olaya, Diplomatic Quarter, and King Abdullah Financial District (KAFD), paired with Basma al Mustaqbal chauffeur and coach transfers.",
    ],
    zones: [
      {
        name: "Olaya & KAFD",
        category: "Executive & 5-Star Business Tier",
        description: "Premier business hotels and luxury towers ideal for corporate delegations and VIP stopovers.",
        highlights: ["Direct access to business districts", "Executive lounge & conference support", "VIP airport meet & greet (RUH)"],
      },
      {
        name: "Diriyah & Heritage Corridor",
        category: "Cultural & Luxury Boutique Tier",
        description: "Curated cultural stays near At-Turaif UNESCO heritage district for Umrah-plus leisure extensions.",
        highlights: ["Guided heritage tours", "Private luxury SUV transfers", "Tailored dining & hospitality"],
      },
    ],
    groundOperations: [
      { title: "RUH Airport Protocol", desc: "Dedicated arrival reception and fast-track transfers from King Khalid International Airport." },
      { title: "Intercity & Air Extensions", desc: "Seamless domestic flight & Haramain/flight connections onward to Jeddah, Makkah, and Madinah." },
    ],
    gallery: [
      { url: "/images/destinations/riyadh.jpg", caption: "Riyadh skyline and Kingdom Centre" },
    ],
    stats: [
      { label: "Airport Code", value: "RUH (King Khalid)" },
      { label: "Focus", value: "VIP & Stopover DMC" },
      { label: "Fleet", value: "Executive Sedans & Coaches" },
      { label: "Support", value: "24/7 Operations" },
    ],
  },
  alula: {
    slug: "alula",
    name: "AlUla",
    arabicName: "العلا",
    tagline: "Living Heritage · Hegra, Desert Canyons & Luxury Extensions",
    heroHeadline: "ALULA.",
    heroSubheadline: "TIMELESS HERITAGE & DESERT LUXURY.",
    overview: [
      "AlUla is Saudi Arabia's premier heritage and eco-luxury destination, featuring Hegra (Madain Salih), Elephant Rock, and dramatic sandstone canyons — a sought-after extension for Umrah and Saudi cultural itineraries.",
      "Mishkat International arranges desert resort allocations, licensed heritage guides, and private ground logistics connecting AlUla seamlessly with Madinah and Tabuk.",
    ],
    zones: [
      {
        name: "Ashar Valley & Desert Resorts",
        category: "Ultra-Luxury & Boutique Tier",
        description: "Architectural canyon resorts and luxury tented camps nestled among AlUla's sandstone formations.",
        highlights: ["Private desert villas", "Curated sunset & stargazing experiences", "Chauffeur-driven 4x4 transfers"],
      },
      {
        name: "AlUla Old Town & Oasis",
        category: "Cultural & Heritage Access",
        description: "Boutique stays close to AlUla Old Town, Dadan, and Hegra UNESCO heritage sites.",
        highlights: ["Licensed heritage site permits", "Multilingual cultural guides", "Direct Madinah overland link (~3.5 hrs)"],
      },
    ],
    groundOperations: [
      { title: "Madinah – AlUla Corridor", desc: "Private luxury SUV and coach transfers linking Masjid an-Nabawi directly with AlUla resorts." },
      { title: "Hegra & Old Town Permits", desc: "Pre-arranged entry passes and guided heritage excursions for B2B agency groups." },
    ],
    gallery: [
      { url: "/images/destinations/alula.jpg", caption: "Al-Farid Palace (Hegra), AlUla" },
    ],
    stats: [
      { label: "Airport Code", value: "ULH (AlUla Intl)" },
      { label: "From Madinah", value: "~3.5 Hours Overland" },
      { label: "Highlight", value: "Hegra UNESCO Site" },
      { label: "Tier", value: "Boutique & Luxury" },
    ],
  },
  taif: {
    slug: "taif",
    name: "Taif",
    arabicName: "الطائف",
    tagline: "City of Roses · Highland Retreat & Historic Miqat Route",
    heroHeadline: "TAIF.",
    heroSubheadline: "HIGHLAND SERENITY ABOVE MAKKAH.",
    overview: [
      "Perched in the Sarawat Mountains just ~90 minutes from Makkah, Taif offers cool highland air, historic Islamic landmarks, and rose gardens — making it an ideal day excursion or multi-day extension for Umrah groups.",
      "Mishkat International operates scheduled mountain coach tours, Al Hada cable car excursions, and highland hotel stays.",
    ],
    zones: [
      {
        name: "Al Hada & Al Shafa Highlands",
        category: "Scenic Mountain Resorts",
        description: "Cool-climate resorts overlooking the dramatic Al Hada escarpment and mountain valleys.",
        highlights: ["Rose distillery & farm visits", "Al Hada mountain views", "Cool summer temperatures"],
      },
    ],
    groundOperations: [
      { title: "Makkah – Taif Day Tours", desc: "Round-trip luxury coach excursions from Makkah hotels with multilingual Ziyarat guides." },
      { title: "Miqat Qarn al-Manazil", desc: "Coordinated spiritual stopovers for groups entering Ihram from the eastern route." },
    ],
    gallery: [
      { url: "/images/destinations/taif.jpg", caption: "Al-Hada mountain pass in the Taif region" },
    ],
    stats: [
      { label: "Airport Code", value: "TIF (Taif Intl)" },
      { label: "From Makkah", value: "~90 Mins Overland" },
      { label: "Signature", value: "City of Roses & Highlands" },
      { label: "Service", value: "Day Tours & Stays" },
    ],
  },
  yanbu: {
    slug: "yanbu",
    name: "Yanbu",
    arabicName: "ينبع",
    tagline: "Red Sea Coast · Coastal Serenity Between Jeddah & Madinah",
    heroHeadline: "YANBU.",
    heroSubheadline: "RED SEA COASTAL GATEWAY.",
    overview: [
      "Located along the Red Sea coast within ~2.5 hours of Madinah, Yanbu offers waterfront resorts, historic coral-stone architecture, and serene Red Sea leisure for families and Umrah-plus itineraries.",
    ],
    zones: [
      {
        name: "Yanbu Waterfront & Royal Commission",
        category: "Coastal Resort & Family Tier",
        description: "Beachfront resorts and marina promenades ideal for post-Umrah family relaxation.",
        highlights: ["Red Sea coastal resorts", "Marine & diving excursions", "Historic Yanbu Al-Bahr quarter"],
      },
    ],
    groundOperations: [
      { title: "Madinah – Yanbu Coastal Link", desc: "Direct private transfers and group coaches between Madinah and Yanbu waterfront hotels." },
    ],
    gallery: [
      { url: "/images/destinations/yanbu.jpg", caption: "Red Sea coastline at Yanbu" },
    ],
    stats: [
      { label: "Airport Code", value: "YNB (Yanbu)" },
      { label: "From Madinah", value: "~2.5 Hours Overland" },
      { label: "Region", value: "Red Sea Coast" },
      { label: "Focus", value: "Coastal & Family Stays" },
    ],
  },
  tabuk: {
    slug: "tabuk",
    name: "Tabuk",
    arabicName: "تبوك",
    tagline: "Northern Gateway · Historic Route & Red Sea Corridor",
    heroHeadline: "TABUK.",
    heroSubheadline: "NORTHERN HERITAGE & MOUNTAIN FRONTIER.",
    overview: [
      "Tabuk anchors northwestern Saudi Arabia, rich in Islamic history (Battle of Tabuk landmarks) and dramatic desert valleys such as Wadi Al-Disah, serving as a northern gateway for overland and regional itineraries.",
    ],
    zones: [
      {
        name: "Tabuk City & Wadi Al-Disah",
        category: "Heritage & Nature Expeditions",
        description: "Comfortable city hotels paired with guided excursions to Wadi Al-Disah and historic Tabuk Castle.",
        highlights: ["Wadi Al-Disah canyon tours", "Islamic heritage landmarks", "Regional airport connectivity (TUU)"],
      },
    ],
    groundOperations: [
      { title: "Regional Transfers & Guides", desc: "4x4 expedition vehicles and licensed guides for northern heritage and canyon circuits." },
    ],
    gallery: [
      { url: "/images/destinations/tabuk.jpg", caption: "Wadi Al-Disah valley in Tabuk" },
    ],
    stats: [
      { label: "Airport Code", value: "TUU (Tabuk)" },
      { label: "Highlight", value: "Wadi Al-Disah" },
      { label: "Region", value: "Northwest KSA" },
      { label: "Support", value: "Group & Private DMC" },
    ],
  },
  dammam: {
    slug: "dammam",
    name: "Dammam",
    arabicName: "الدمام",
    tagline: "Eastern Province · Arabian Gulf Hub & King Fahd Gateway",
    heroHeadline: "DAMMAM.",
    heroSubheadline: "EASTERN PROVINCE & GULF GATEWAY.",
    overview: [
      "Dammam and the neighboring Khobar-Dhahran metropolitan area form Saudi Arabia's Eastern Province hub, connected via King Fahd International Airport (DMM) and the Gulf causeway corridor.",
    ],
    zones: [
      {
        name: "Dammam Corniche & Al Khobar",
        category: "Business & Waterfront Hospitality",
        description: "Modern waterfront hotels, Ithra cultural center visits, and seamless airport transit.",
        highlights: ["King Fahd Intl Airport (DMM) handling", "Corniche & Al Khobar hospitality", "Domestic flights to JED & MED"],
      },
    ],
    groundOperations: [
      { title: "Eastern Arrival Handling", desc: "Meet & assist at DMM, hotel contracting, and onward domestic connections to the Two Holy Cities." },
    ],
    gallery: [
      { url: "/images/destinations/dammam.jpg", caption: "Dammam Corniche on the Arabian Gulf" },
    ],
    stats: [
      { label: "Airport Code", value: "DMM (King Fahd)" },
      { label: "Region", value: "Eastern Province" },
      { label: "Focus", value: "Gulf & Corporate Transit" },
      { label: "Support", value: "24/7 Operations" },
    ],
  },
  jizan: {
    slug: "jizan",
    name: "Jizan",
    arabicName: "جازان",
    tagline: "Southern Coast · Farasan Islands & Tropical Highlands",
    heroHeadline: "JIZAN.",
    heroSubheadline: "SOUTHERN RED SEA & FARASAN GATEWAY.",
    overview: [
      "Jizan sits on Saudi Arabia's southern Red Sea coast, offering access to the Farasan Islands marine sanctuary, lush Fifa mountains, and southern regional hospitality.",
    ],
    zones: [
      {
        name: "Jizan Waterfront & Farasan Access",
        category: "Coastal & Island Excursions",
        description: "Waterfront accommodations and coordinated ferry transfers to the Farasan Islands.",
        highlights: ["Farasan Islands day trips", "Fifa Mountain terraces", "JIZ airport meet & assist"],
      },
    ],
    groundOperations: [
      { title: "Southern Coast Logistics", desc: "Airport transfers, coastal hotel blocks, and guided mountain/island excursions." },
    ],
    gallery: [
      { url: "/images/destinations/jizan.jpg", caption: "Farasan Islands in the Jazan Region" },
    ],
    stats: [
      { label: "Airport Code", value: "JIZ (Jizan)" },
      { label: "Highlight", value: "Farasan Islands" },
      { label: "Region", value: "Southwest Coast" },
      { label: "Support", value: "Full Ground Handling" },
    ],
  },
  abha: {
    slug: "abha",
    name: "Abha",
    arabicName: "أبها",
    tagline: "Asir Highlands · Mist-Capped Peaks & Heritage Villages",
    heroHeadline: "ABHA.",
    heroSubheadline: "MISTY HIGHLANDS OF ASIR.",
    overview: [
      "Nestled high in the Asir Mountains, Abha is celebrated for its cool year-round climate, green mountain ridges, and historic stone villages like Rijal Almaa — a favorite summer extension for Saudi-bound groups.",
    ],
    zones: [
      {
        name: "Al Soudah & Rijal Almaa",
        category: "Highland & Heritage Tier",
        description: "Mountain-view hotels and guided cultural tours through Rijal Almaa heritage village and Al Soudah peaks.",
        highlights: ["Cool mountain climate", "Rijal Almaa UNESCO heritage", "Cable car & ridge excursions"],
      },
    ],
    groundOperations: [
      { title: "AHB Airport & Mountain Fleet", desc: "Punctual transfers from Abha International Airport (AHB) with experienced mountain drivers." },
    ],
    gallery: [
      { url: "/images/destinations/abha.jpg", caption: "Rijal Almaa heritage village in Asir, near Abha" },
    ],
    stats: [
      { label: "Airport Code", value: "AHB (Abha Intl)" },
      { label: "Highlight", value: "Rijal Almaa & Al Soudah" },
      { label: "Region", value: "Asir Highlands" },
      { label: "Climate", value: "Cool Mountain Air" },
    ],
  },
};

