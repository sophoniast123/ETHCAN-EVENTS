/**
 * Central content store for the ETHCAN Events landing page.
 * Swap this file's contents for CMS data later without touching components.
 */

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;

export const STATS = [
  { value: 350, suffix: "+", label: "Events hosted" },
  { value: 48, suffix: "K", label: "Guests welcomed" },
  { value: 120, suffix: "+", label: "Partner venues & vendors" },
  { value: 11, suffix: "", label: "Years of celebration" },
] as const;

export interface Service {
  key: string;
  title: string;
  amharic: string;
  description: string;
  icon: string; // key resolved to a Lucide icon in Services.tsx
}

export const SERVICES: Service[] = [
  {
    key: "weddings",
    title: "Weddings & Melse",
    amharic: "ሰርግ",
    description:
      "From the church ceremony to the melse and kelekel, we choreograph multi-day Ethiopian weddings with Canadian polish — traditional dress, live masinko, and menus your grandmother would approve of.",
    icon: "HeartHandshake",
  },
  {
    key: "festivals",
    title: "Cultural Festivals",
    amharic: "በዓላት",
    description:
      "Meskel bonfires, Enkutatash new-year celebrations, and Timket processions — produced at city scale with permits, staging, security, and thousands of guests handled end to end.",
    icon: "Flame",
  },
  {
    key: "corporate",
    title: "Corporate Events",
    amharic: "ድርጅታዊ",
    description:
      "Galas, product launches, and diaspora business summits. We bring boardroom precision and a coffee-ceremony welcome that no hotel package can match.",
    icon: "Briefcase",
  },
  {
    key: "concerts",
    title: "Concerts & Live Shows",
    amharic: "ኮንሰርት",
    description:
      "We tour East African headliners through Canadian venues — booking, production, ticketing, and sold-out rooms from Toronto to Vancouver.",
    icon: "Music4",
  },
  {
    key: "private",
    title: "Private Celebrations",
    amharic: "ግብዣ",
    description:
      "Graduations, christenings, milestone birthdays, and intimate coffee ceremonies — styled, catered, and hosted so your family can simply be guests.",
    icon: "PartyPopper",
  },
  {
    key: "hybrid",
    title: "Virtual & Hybrid",
    amharic: "ቨርቹዋል",
    description:
      "Live-streamed weddings for family in Addis, hybrid conferences, and multi-city broadcasts — broadcast-grade production that keeps the diaspora in the room.",
    icon: "MonitorPlay",
  },
];

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  tall?: boolean;
}

export const GALLERY: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    alt: "Elegant gold-toned reception table setting at an ETHCAN gala",
    caption: "Habesha Gala — Fairmont Royal York",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=80",
    alt: "Crowd celebrating under confetti at a concert",
    caption: "Teddy Afro Live — Coca-Cola Coliseum",
  },
  {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    alt: "Bride and groom during an outdoor wedding ceremony",
    caption: "Selam & Daniel — Lakeside Melse",
  },
  {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
    alt: "Delegates at a diaspora business conference",
    caption: "Ethio-Canadian Business Summit",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
    alt: "Guests holding sparklers at an evening celebration",
    caption: "Enkutatash Under the Stars",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    alt: "Candlelit private dining room prepared for a celebration",
    caption: "Private Coffee Ceremony Dinner",
  },
  {
    src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
    alt: "Stage lights over a live concert crowd",
    caption: "Meskel Square North — Echo Beach",
  },
  {
    src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
    alt: "Speaker on a purple-lit corporate stage",
    caption: "Diaspora Tech Keynote",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  image: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "ETHCAN gave us a wedding that honoured both of our worlds. My mother cried when the masinko started — and our Canadian guests are still talking about the coffee ceremony a year later.",
    name: "Selamawit Bekele",
    role: "Bride, Toronto wedding & melse",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "They filled a 3,000-seat venue in three weeks and the production rivalled anything I've toured in Europe. The most professional promoters I've worked with in North America.",
    name: "Dawit Girma",
    role: "Artist manager, Addis Ababa",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "Our annual gala went from a hotel banquet to the cultural event of the season. Sponsorship doubled. ETHCAN understands both the community and the boardroom.",
    name: "Jennifer MacLeod",
    role: "Executive Director, community foundation",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "Enkutatash with ETHCAN felt like being home in Addis for a night — the food, the music, the eskista on stage. My kids finally saw their culture celebrated at full scale.",
    name: "Yohannes Tesfaye",
    role: "Festival guest, Scarborough",
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=400&q=80",
  },
];

export interface EventItem {
  id: string;
  title: string;
  month: string;
  day: string;
  year: string;
  location: string;
  time: string;
  blurb: string;
  details: string;
  tag: string;
}

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: "enkutatash-2026",
    title: "Enkutatash Festival 2026",
    month: "SEP",
    day: "12",
    year: "2026",
    location: "Mel Lastman Square, Toronto",
    time: "12:00 PM – 10:00 PM",
    tag: "Festival",
    blurb:
      "Ring in Ethiopian New Year 2019 with live music, a daisy-lit main stage, food from 30+ vendors, and the city's largest eskista circle.",
    details:
      "Our flagship free festival returns for its eighth year. Headline performances announced in August, plus a children's cultural village, traditional dress fashion show, and a sunset coffee ceremony for 500 guests. Family-friendly, fully accessible site, TTC-adjacent.",
  },
  {
    id: "habesha-gala-2026",
    title: "Habesha Excellence Gala",
    month: "OCT",
    day: "24",
    year: "2026",
    location: "Fairmont Royal York, Toronto",
    time: "6:30 PM – 1:00 AM",
    tag: "Gala",
    blurb:
      "A black-tie evening honouring Ethiopian-Canadian leaders in business, medicine, arts, and community service — with a five-course fusion dinner.",
    details:
      "Now in its sixth year, the Gala funds our youth scholarship program. The evening includes a live auction, performances by the Zema Ensemble, and keynote remarks. Tables of ten available; individual tickets include valet and after-party access.",
  },
  {
    id: "timket-2027",
    title: "Timket on the Waterfront",
    month: "JAN",
    day: "19",
    year: "2027",
    location: "Harbourfront Centre, Toronto",
    time: "9:00 AM – 4:00 PM",
    tag: "Cultural",
    blurb:
      "The Epiphany procession comes to Lake Ontario — tabot procession, choir performances, and a warming village of tents, tea, and dabo.",
    details:
      "Produced in partnership with three Toronto-area Ethiopian Orthodox churches. Heated hospitality tents, live broadcast for family overseas, and a photography exhibit tracing 50 years of Timket in the diaspora. Free and open to all.",
  },
];

export const WHY_US = [
  {
    icon: "Sparkles",
    title: "Cultural fluency, both ways",
    description:
      "We plan in Amharic and English. Your elders are honoured, your venue contracts are airtight, and nothing is lost in translation between traditions.",
  },
  {
    icon: "ClipboardCheck",
    title: "Flawless execution",
    description:
      "Run-of-show scripts to the minute, licensed and insured crews, and a producer on the floor at every event. 350+ events, zero cancelled.",
  },
  {
    icon: "Handshake",
    title: "A vendor family, not a list",
    description:
      "Injera bakers, habesha dress designers, masinko players, av crews — a vetted network built over a decade that no directory can replicate.",
  },
  {
    icon: "Globe2",
    title: "Diaspora reach",
    description:
      "Marketing that actually reaches the community — from church bulletins to TikTok — plus live streams that bring Addis into the room.",
  },
  {
    icon: "Shield",
    title: "Transparent budgets",
    description:
      "Line-item quotes, no hidden markups, and weekly cost tracking. You always know where every dollar of your celebration is going.",
  },
  {
    icon: "Award",
    title: "Award-winning design",
    description:
      "Two-time winner, Canadian Special Events 'Cultural Event of the Year.' Our decor team turns ballrooms into highlands.",
  },
] as const;

export const CONTACT_INFO = {
  phone: "+1 (416) 555-0192",
  email: "hello@ethcanevents.ca",
  address: "1200 Danforth Ave, Suite 204, Toronto, ON M4J 1M6",
  hours: "Mon–Sat, 9 AM – 7 PM ET",
} as const;
