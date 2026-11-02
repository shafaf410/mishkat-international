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
        url: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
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
        url: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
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
};

