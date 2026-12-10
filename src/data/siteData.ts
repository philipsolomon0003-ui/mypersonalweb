export const TELEGRAM_HANDLE = '@Phamouxetv';
export const TELEGRAM_URL = 'https://t.me/Phamouxetv';
export const TELEGRAM_SHOWCASE_URL = 'https://t.me/famousmediatech';
export const WHATSAPP_URL = 'https://wa.link/cujvj2';

export function buildTelegramLink(message?: string): string {
  if (!message) return TELEGRAM_URL;
  return `${TELEGRAM_URL}?text=${encodeURIComponent(message)}`;
}

export interface NavItem {
  label: string;
  href: string;
  route: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#top', route: '/' },
  { label: 'Channels', href: '#channels', route: '/channels' },
  { label: 'Subscription', href: '#subscription', route: '/subscription' },
  { label: 'Reseller Panels', href: '#reseller-panels', route: '/reseller-panels' },
  { label: 'Restream', href: '#restream', route: '/restream' },
  { label: 'App Rebrand', href: '#app-rebrand', route: '/app-rebrand' },
  { label: 'Devices', href: '#devices', route: '/#devices' },
  { label: 'Testimonials', href: '#testimonials', route: '/#testimonials' },
  { label: 'FAQ', href: '#faq', route: '/faq' },
  { label: 'Community', href: '#community', route: '/#community' },
  { label: 'Payments', href: '#payments', route: '/#payments' },
  { label: 'Contact', href: '#contact', route: '/contact' },
];

export const MARQUEE_PILLS = [
  'FAMOUS MEDIA TECHNOLOGIES • PREMIUM ENTERTAINMENT SETUP',
  'SUBSCRIPTIONS FROM $10 • MULTI-DEVICE SUPPORT',
  'RESELLER PANELS • 120 CREDITS FOR $300',
  'RESTREAM SERVICES • FROM $150/MO • ANTI-BUFFER TECH',
  'APP REBRANDING • YOUR LOGO & BRAND • $150',
  '99.9% UPTIME • DEDICATED SERVERS • DIRECT TELEGRAM SUPPORT',
];

export interface QuickService {
  title: string;
  price: string;
  detail: string;
  href: string;
  badge: string;
}

export const QUICK_SERVICES: QuickService[] = [
  {
    title: 'Subscription',
    price: 'From $10',
    detail: '1, 3, 6 & 12 Month personal access plans with setup guidance.',
    href: '#subscription',
    badge: 'Streaming Plans',
  },
  {
    title: 'Reseller Panel',
    price: '120 Credits — $300',
    detail: 'Manage your own customers, renewals, and panel dashboard.',
    href: '#reseller-panels',
    badge: 'For Resellers',
  },
  {
    title: 'Restream Services',
    price: 'From $150/mo',
    detail: 'High-performance restream infrastructure with anti-buffer tech.',
    href: '#restream',
    badge: 'Infrastructure',
  },
  {
    title: 'App Rebrand',
    price: '$150',
    detail: 'Put your own brand name, logo & colours on a supported app.',
    href: '#app-rebrand',
    badge: 'Brand Identity',
  },
];

export type ChannelCategory =
  | 'All'
  | 'Sports'
  | 'Entertainment'
  | 'News'
  | 'Kids'
  | 'Movies'
  | 'International';

export interface ChannelEntry {
  name: string;
  category: Exclude<ChannelCategory, 'All'>;
  tag: string;
  image: string;
}

export const CHANNEL_CATEGORIES: ChannelCategory[] = [
  'All',
  'Sports',
  'Entertainment',
  'News',
  'Kids',
  'Movies',
  'International',
];

export const CHANNEL_ENTRIES: ChannelEntry[] = [
  { name: 'Sports Channel 1', category: 'Sports', tag: 'Live HD / 4K', image: '/images/famous/sports-1.jpg' },
  { name: 'Sports Channel 2', category: 'Sports', tag: 'Live Events', image: '/images/famous/sports-2.jpg' },
  { name: 'Football Channel', category: 'Sports', tag: 'Matchday', image: '/images/famous/football.jpg' },
  { name: 'Motorsport Channel', category: 'Sports', tag: 'Grand Prix', image: '/images/famous/motorsport.jpg' },
  { name: 'Fight Sports Channel', category: 'Sports', tag: 'PPV & Cards', image: '/images/famous/fight-sports.jpg' },
  { name: 'Entertainment Channel 1', category: 'Entertainment', tag: 'General TV', image: '/images/famous/entertainment-1.jpg' },
  { name: 'Entertainment Channel 2', category: 'Entertainment', tag: 'Prime Shows', image: '/images/famous/entertainment-2.jpg' },
  { name: 'Documentary Channel', category: 'Entertainment', tag: 'Nature & History', image: '/images/famous/documentary.jpg' },
  { name: 'News Channel 1', category: 'News', tag: '24/7 World', image: '/images/famous/news-1.jpg' },
  { name: 'News Channel 2', category: 'News', tag: 'Breaking', image: '/images/famous/news-2.jpg' },
  { name: 'Business News Channel', category: 'News', tag: 'Markets', image: '/images/famous/business-news.jpg' },
  { name: 'Kids Channel 1', category: 'Kids', tag: 'Family', image: '/images/famous/kids-1.jpg' },
  { name: 'Kids Channel 2', category: 'Kids', tag: 'Early Learning', image: '/images/famous/kids-2.jpg' },
  { name: 'Cartoon Channel', category: 'Kids', tag: 'Animation', image: '/images/famous/cartoon.jpg' },
  { name: 'Movie Channel 1', category: 'Movies', tag: 'Cinema', image: '/images/famous/movie-1.jpg' },
  { name: 'Movie Channel 2', category: 'Movies', tag: 'Blockbusters', image: '/images/famous/movie-2.jpg' },
  { name: 'Classic Movies Channel', category: 'Movies', tag: 'Classics', image: '/images/famous/classic-movies.jpg' },
  { name: 'International Channel 1', category: 'International', tag: 'Global', image: '/images/famous/international-1.jpg' },
  { name: 'International Channel 2', category: 'International', tag: 'Multi-Region', image: '/images/famous/international-2.jpg' },
  { name: 'Regional Channel', category: 'International', tag: 'Local Packs', image: '/images/famous/regional.jpg' },
];

export const LIVE_SPORTS = [
  { num: '01', name: 'Football', note: 'Domestic & international leagues', image: '/images/famous/sport-football.jpg' },
  { num: '02', name: 'Basketball', note: 'Pro & tournament coverage', image: '/images/famous/sport-basketball.jpg' },
  { num: '03', name: 'NFL', note: 'Regular season & playoffs', image: '/images/famous/nfl.jpg' },
  { num: '04', name: 'UFC & Boxing', note: 'Fight nights & main cards', image: '/images/famous/fight.jpg' },
  { num: '05', name: 'Formula 1', note: 'Practice, qualifying & race day', image: '/images/famous/f1.jpg' },
];

export const MOVIE_GENRES = [
  { name: 'Action', image: '/images/famous/action.jpg' },
  { name: 'Adventure', image: '/images/famous/adventure.jpg' },
  { name: 'Drama', image: '/images/famous/drama.jpg' },
  { name: 'Comedy', image: '/images/famous/comedy.jpg' },
  { name: 'Sci-Fi', image: '/images/famous/scifi.jpg' },
  { name: 'Thriller', image: '/images/famous/thriller.jpg' },
];

export const SERIES_GENRES = [
  { name: 'Crime', image: '/images/famous/crime.jpg' },
  { name: 'Drama', image: '/images/famous/series-drama.jpg' },
  { name: 'Sci-Fi', image: '/images/famous/series-scifi.jpg' },
  { name: 'Thriller', image: '/images/famous/series-thriller.jpg' },
];

export const CATEGORY_STRIP = [
  { name: 'Sports', image: '/images/famous/category-sports.jpg' },
  { name: 'News', image: '/images/famous/news.jpg' },
  { name: 'Entertainment', image: '/images/famous/category-entertainment.jpg' },
  { name: 'Kids', image: '/images/famous/kids.jpg' },
  { name: 'Lifestyle', image: '/images/famous/lifestyle.jpg' },
  { name: 'International', image: '/images/famous/category-international.jpg' },
];

export const PLATFORM_FEATURES = [
  'EPG Support',
  'Catch-Up Support',
  'Multi-Device Support',
  'HD / 4K Support',
  'Organized Content',
  'Easy Setup',
  'Customer Support',
  'Flexible Plans',
  'Reseller Management',
  'Branded App Options',
  'Admin Panel',
  'Direct Communication',
];

export const SUPPORTED_DEVICES = [
  'Samsung Smart TV',
  'LG Smart TV',
  'Android TV',
  'Amazon Firestick',
  'iPhone',
  'Android',
  'iPad',
  'Windows',
  'Mac',
  'Roku',
  'Web',
];

export interface SubscriptionPlan {
  duration: string;
  price: string;
  badge?: string;
  description: string;
  features: string[];
  telegramMessage: string;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    duration: '1 Month',
    price: '$10',
    description: 'A simple way to start and try the service on your device.',
    features: ['Setup guidance', 'Direct support', 'Device check before ordering'],
    telegramMessage: 'Hi, I want the 1 Month plan ($10).',
  },
  {
    duration: '3 Months',
    price: '$25',
    description: 'A quarter of access with fewer renewals to think about.',
    features: ['Setup guidance', 'Direct support', 'Device check before ordering'],
    telegramMessage: 'Hi, I want the 3 Months plan ($25).',
  },
  {
    duration: '6 Months',
    price: '$40',
    description: 'Half a year of access for regular viewers.',
    features: ['Setup guidance', 'Direct support', 'Device check before ordering'],
    telegramMessage: 'Hi, I want the 6 Months plan ($40).',
  },
  {
    duration: '12 Months',
    price: '$70',
    badge: 'Longer plan',
    description: 'A full year of access with a single order.',
    features: ['Setup guidance', 'Direct support', 'Device check before ordering'],
    telegramMessage: 'Hi, I want the 12 Months plan ($70).',
  },
];

export const SUBSCRIPTION_STEPS = [
  { num: '01', title: 'Choose your plan', desc: 'Pick 1, 3, 6, or 12 months based on how long you want access.' },
  { num: '02', title: 'Send your request', desc: 'Message us directly on Telegram with your plan and device.' },
  { num: '03', title: 'Confirm payment and setup details', desc: 'Verify availability, payment option, and app compatibility.' },
  { num: '04', title: 'Receive your service information', desc: 'Get your credentials and guided setup for your screen.' },
];

export const RESELLER_HIGHLIGHTS = [
  'Customer Management',
  'Subscription Management',
  'Credit-Based Workflow',
  'Dashboard Access',
  'Renewal Management',
  'Direct Support',
];

export interface ResellerTier {
  credits: number;
  priceUsd: string;
  badge: string;
}

export const RESELLER_TIERS: ResellerTier[] = [
  { credits: 120, priceUsd: '300', badge: 'Starter Reseller Entry' },
  { credits: 250, priceUsd: '550', badge: 'Scaling Volume' },
  { credits: 500, priceUsd: '1,100', badge: 'Wholesale Operator' },
];

export interface PanelItem {
  name: string;
  label: string;
  image: string;
  summary: string;
}

export const ALL_PANEL_ITEMS: PanelItem[] = [
  {
    name: 'B1G',
    label: 'Reseller panel',
    image: '/images/panels/panel-b1g.jpg',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Strong 8K',
    label: 'Reseller panel',
    image: '/images/panels/panel-strong8k.png',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Ultra 8K OTT',
    label: 'OTT panel',
    image: '/images/panels/panel-ultra8k.png',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: '4K OTT',
    label: 'OTT panel',
    image: '/images/panels/panel-4kott.webp',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Lion OTT',
    label: 'OTT panel',
    image: '/images/panels/panel-lion.png',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Dino',
    label: 'Reseller panel',
    image: '/images/panels/panel-dino.webp',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Trex',
    label: 'Reseller panel',
    image: '/images/panels/panel-trex.png',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Mega OTT',
    label: 'OTT panel',
    image: '/images/panels/panel-megaott.webp',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Extra OTT',
    label: 'OTT panel',
    image: '/images/panels/panel-extraott.webp',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Skyglass',
    label: 'Reseller panel',
    image: '/images/panels/panel-skyglass.png',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Starshare',
    label: 'Reseller panel',
    image: '/images/panels/panel-starshare.png',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Opplex',
    label: 'Reseller panel',
    image: '/images/panels/panel-opplex.webp',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Geo',
    label: 'Reseller panel',
    image: '/images/panels/panel-geo.jpg',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
  {
    name: 'Golden OTT',
    label: 'OTT panel',
    image: '/images/panels/panel-golden.jpg',
    summary: 'Credit rules, setup and features confirmed directly on request.',
  },
];

export const FEATURED_PANELS: PanelItem[] = ALL_PANEL_ITEMS.slice(0, 5);

export const ALL_PANELS: string[] = ALL_PANEL_ITEMS.map((p) => p.name);

export interface RestreamPlan {
  name: string;
  price: string;
  period: string;
  featured?: boolean;
  features: string[];
  telegramMessage: string;
}

export const RESTREAM_PLANS: RestreamPlan[] = [
  {
    name: '50 Connections',
    price: '$150',
    period: '/mo',
    features: [
      'Low Latency',
      'Anti-Buffer Tech',
      'Dedicated Server',
      'M3U / Xtream Codes',
      '24/7 Monitoring',
    ],
    telegramMessage: 'Hi, I want Restream 50 Connections ($150/mo).',
  },
  {
    name: '100 Connections',
    price: '$250',
    period: '/mo',
    featured: true,
    features: [
      'Everything in 50',
      'More Bandwidth',
      'Backup Server',
      'Full HD / 4K',
    ],
    telegramMessage: 'Hi, I want Restream 100 Connections ($250/mo).',
  },
  {
    name: '200 Connections',
    price: '$400',
    period: '/mo',
    features: [
      'Everything in 100',
      'Priority Routing',
      'DDoS Protection',
    ],
    telegramMessage: 'Hi, I want Restream 200 Connections ($400/mo).',
  },
  {
    name: 'Unlimited',
    price: '$1000',
    period: '/mo',
    features: [
      'Unlimited Connections',
      'Multi-region CDN',
      'SLA & Uptime Guarantee',
      'Custom Setup',
    ],
    telegramMessage: 'Hi, I want Restream Unlimited ($1000/mo).',
  },
];

export const SERVER_FEATURES = [
  {
    title: 'Dedicated Servers',
    description: 'Exclusive resources for zero buffering during peak hours.',
    icon: 'server',
  },
  {
    title: 'Anti-Freeze Tech',
    description: 'Proprietary load balancing ensuring uninterrupted streams.',
    icon: 'shield',
  },
  {
    title: 'Multi-region CDN',
    description: 'Global content delivery network for lowest latency worldwide.',
    icon: 'globe',
  },
  {
    title: 'DDoS Protection',
    description: 'Enterprise-grade security preventing malicious attacks.',
    icon: 'lock',
  },
];

export const REBRAND_INCLUDED = [
  'Your Brand Name',
  'Your Logo',
  'Your Brand Colours',
  'App Branding',
];

export const SUPPORTED_REBRAND_APPS = [
  { name: 'IBO Player', platforms: 'Smart TV • Mobile', image: '/images/apps/app-iboplayer.jpg' },
  { name: 'IBO Glass 43', platforms: 'Illustrative artwork • Smart TV', image: '/images/famous/ibo-glass.jpg' },
  { name: 'IBO Ultra', platforms: 'Illustrative artwork • Smart TV', image: '/images/famous/ibo-ultra.jpg' },
  { name: 'XCIPTV', platforms: 'Android • Android TV', image: '/images/apps/app-xciptv.png' },
  { name: 'Smarters Pro', platforms: 'Multi-platform', image: '/images/apps/app-smarterspro.jpg' },
  { name: 'Smarters Lite', platforms: 'iOS • Apple TV', image: '/images/apps/app-smarterslite.jpg' },
  { name: 'TiviMate', platforms: 'Android TV', image: '/images/apps/app-tivimate.png' },
  { name: 'Sparkle TV', platforms: 'Android TV', image: '/images/apps/app-sparkle.png' },
  { name: 'Wave TV', platforms: 'Illustrative artwork • Smart TV', image: '/images/famous/wave-tv.jpg' },
  { name: 'YouTivi', platforms: 'Multi-platform', image: '/images/apps/app-youtivi.png' },
  { name: 'IBO Hulk', platforms: 'Illustrative artwork • Smart TV', image: '/images/famous/ibo-hulk.jpg' },
  { name: 'Cinema HD', platforms: 'Illustrative artwork • Android', image: '/images/famous/cinema-hd.jpg' },
];

export const REBRAND_STEPS = [
  { num: '01', title: 'Send your brand details', desc: 'Share your business name and the supported app you want branded.' },
  { num: '02', title: 'Provide your logo and colours', desc: 'Send your high-resolution logo and brand palette preferences.' },
  { num: '03', title: 'Confirm the supported app', desc: 'Verify platform support (Android, Firestick, Android TV, Web, iOS where supported).' },
  { num: '04', title: 'Branding setup begins', desc: 'We apply your visual identity and custom branding configuration.' },
  { num: '05', title: 'Receive the finished branded version', desc: 'Test and deploy your custom-branded app build.' },
];

export const REQUIREMENTS_LIST = [
  {
    service: 'Subscription',
    items: ['Preferred plan duration (1, 3, 6, or 12 months)', 'Your device & platform', 'Country or region for channel check'],
  },
  {
    service: 'Reseller Panel',
    items: ['Preferred panel option (or ask for recommendations)', 'Credit package (120 Credits — $300)', 'Reseller or business name'],
  },
  {
    service: 'Restream Service',
    items: ['Connection tier (50, 100, 200, or Unlimited)', 'Preferred output format (M3U / Xtream Codes)', 'Target streaming region / server preference'],
  },
  {
    service: 'App Rebrand',
    items: ['Business / brand name', 'High-resolution logo & brand colours', 'Supported app choice & target platform', 'Authorised source / materials you own'],
  },
];

export const WHY_US_PILLARS = [
  { num: '01', title: 'Clear Pricing', desc: 'Published upfront rates across subscriptions, panels, restream tiers, and rebranding.' },
  { num: '02', title: 'Direct Communication', desc: 'Speak directly on Telegram (@Phamouxetv) with zero middlemen or slow ticket queues.' },
  { num: '03', title: 'Focused Services', desc: 'Specialized strictly in Subscriptions, Reseller Panels, Restream Services, and App Rebranding.' },
  { num: '04', title: 'Practical Support', desc: 'Device checks before ordering and guided onboarding after confirmation.' },
  { num: '05', title: 'Professional Process', desc: 'Confirm availability, platform support, and exact requirements before you pay.' },
];

export const DEMO_SHOWCASE = [
  { num: '01', title: 'App Rebrand Showcase 01', label: 'Mobile Interface', tag: 'Demo Showcase', image: '/images/famous/demo-rebrand-01.jpg' },
  { num: '02', title: 'App Rebrand Showcase 02', label: 'Smart TV Layout', tag: 'Demo Showcase', image: '/images/famous/demo-rebrand-02.jpg' },
  { num: '03', title: 'App Rebrand Showcase 03', label: 'App Icon Identity', tag: 'Demo Showcase', image: '/images/famous/demo-rebrand-03.jpg' },
  { num: '04', title: 'App Interface 04', label: 'Player Navigation', tag: 'Demo Showcase', image: '/images/famous/demo-interface-04.jpg' },
  { num: '05', title: 'Reseller Dashboard 05', label: 'Credit & Line Control', tag: 'Demo Showcase', image: '/images/famous/dashboard.jpg' },
  { num: '06', title: 'Branding Showcase 06', label: 'Custom Palette & Splash', tag: 'Demo Showcase', image: '/images/famous/branding.jpg' },
];

export interface TestimonialItem {
  name: string;
  location: string;
  service: string;
  quote: string;
  image: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Oliver H.',
    location: 'United Kingdom',
    service: 'Subscription',
    image: '/images/famous/customer-1.jpg',
    quote: 'Quick device check on Telegram before ordering, clear $10–$70 pricing, and smooth setup on my Smart TV.',
  },
  {
    name: 'Lukas M.',
    location: 'Germany',
    service: 'App Rebrand',
    image: '/images/famous/customer-2.jpg',
    quote: 'Sent our logo and colour scheme and got a clean branded Android & Firestick build for $150 without extra headaches.',
  },
  {
    name: 'Rohan S.',
    location: 'India',
    service: 'Reseller Panel',
    image: '/images/famous/customer-3.jpg',
    quote: 'The 120-credit reseller package made managing client renewals simple. Direct guidance helped me pick the right panel.',
  },
  {
    name: 'Chinedu O.',
    location: 'Nigeria',
    service: 'Subscription',
    image: '/images/famous/customer-4.jpg',
    quote: 'Straightforward communication on Telegram, confirmed channel availability for my region first, and setup took minutes.',
  },
  {
    name: 'Tariq A.',
    location: 'United Arab Emirates',
    service: 'App Rebrand',
    image: '/images/famous/customer-5.jpg',
    quote: 'Appreciated the honest explanation of supported platforms upfront and timely delivery of our branded player.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What services does Famous Media Technologies offer?',
    answer: 'We offer four core services: personal streaming Subscriptions ($10–$70), Reseller Panels (120 Credits for $300), high-performance Restream Services ($150–$1000/mo), and App Rebranding ($150 for supported apps).',
  },
  {
    question: 'What are the subscription prices?',
    answer: 'Subscription plans are $10 for 1 Month, $25 for 3 Months, $40 for 6 Months, and $70 for 12 Months. Every plan includes setup guidance, direct support, and a device check before ordering.',
  },
  {
    question: 'What Restream plans and prices are available?',
    answer: 'Our Restream Services start at $150/mo for 50 Connections, $250/mo for 100 Connections, $400/mo for 200 Connections, and $1000/mo for Unlimited Connections — backed by low-latency, anti-buffer tech, dedicated servers, and DDoS protection.',
  },
  {
    question: 'How do I choose a reseller panel?',
    answer: 'Message us on Telegram (@Phamouxetv) with your target region and customer needs. We will confirm current availability and help match you with the best panel from our 14 supported options.',
  },
  {
    question: 'What is included in the $300 reseller panel package?',
    answer: 'The $300 package includes 120 credits, access to an available reseller panel dashboard, customer and renewal management, setup guidance, and direct support.',
  },
  {
    question: 'Which reseller panels are available?',
    answer: 'Depending on current availability, we support B1G, Strong 8K, Ultra 8K OTT, 4K OTT, Lion OTT, Dino, Trex, Mega OTT, Extra OTT, Skyglass, Starshare, Opplex, Geo, and Golden OTT.',
  },
  {
    question: 'What is included in the $150 app rebrand service?',
    answer: 'The $150 app rebrand applies your brand name, your logo, your brand colours, and app branding on a supported existing app.',
  },
  {
    question: 'Does $150 app rebranding include custom app development from scratch?',
    answer: 'No. $150 covers rebranding an existing supported application only, not custom software development from scratch.',
  },
  {
    question: 'Are Samsung Smart TV, LG Smart TV, or Roku included in app rebranding?',
    answer: 'No. Samsung Smart TV, LG Smart TV, and Roku app development are excluded from the $150 app rebrand service. Rebranding covers Android, Firestick, Android TV, Web, and iOS where supported.',
  },
  {
    question: 'Which platforms are supported for subscriptions?',
    answer: 'Subscriptions work across Samsung Smart TV, LG Smart TV, Android TV, Amazon Firestick, iPhone, Android, iPad, Windows, Mac, Roku, and Web. Always confirm your exact device on Telegram before ordering.',
  },
  {
    question: 'Can I preview demos before purchasing?',
    answer: 'Yes. You can review our Demo Showcase section or join our FMT Showcase channel on Telegram to preview layouts and branding work before placing an order.',
  },
  {
    question: 'How do I check channel availability for my region?',
    answer: 'Use our Channel Browser to explore example categories, then message @Phamouxetv on Telegram with your country and desired channels so we can confirm availability before you pay.',
  },
  {
    question: 'What do I need to provide to start an app rebrand?',
    answer: 'You will need your business/brand name, high-resolution logo, brand colour preferences, chosen supported app (e.g., IBO Player, IBO Glass 43, IBO Ultra, XCIPTV), target platform, and authorised source materials.',
  },
  {
    question: 'Do panel features and credit rules vary?',
    answer: 'Yes. Credit deduction rates, dashboard layouts, and availability vary by panel. Ask us on Telegram for current specs on the exact panel you want.',
  },
  {
    question: 'How does the ordering and payment process work?',
    answer: '1) Choose your service, 2) Confirm availability and compatibility on Telegram, 3) Confirm your package and price, and 4) Receive payment instructions for Bitcoin, USDT, Crypto, Bank Transfer, Binance Pay, Revolut, Cash App, or Remitly.',
  },
  {
    question: 'How do I contact Famous Media Technologies?',
    answer: 'All inquiries, orders, and support are handled directly via Telegram at @Phamouxetv (https://t.me/Phamouxetv) and our work preview channel (FMT Showcase).',
  },
];

export const PAYMENT_METHODS = [
  { name: 'Bitcoin', detail: 'BTC • On-chain' },
  { name: 'USDT', detail: 'TRC20 / ERC20' },
  { name: 'Crypto', detail: 'ETH • BNB • SOL & more' },
  { name: 'Bank Transfer', detail: 'International Wire' },
  { name: 'Binance Pay', detail: 'Instant zero-fee transfer' },
  { name: 'Revolut', detail: 'EU / UK payments' },
  { name: 'Cash App', detail: '$Cashtag transfer' },
  { name: 'Remitly', detail: 'International remittance' },
];

export const PAYMENT_STEPS = [
  { num: '01', title: 'Choose your service', desc: 'Subscription, Reseller Panel, Restream Service, or App Rebrand.' },
  { num: '02', title: 'Confirm availability', desc: 'Verify device compatibility, panel stock, or server capacity.' },
  { num: '03', title: 'Confirm your package and price', desc: 'Lock in the exact plan or tier before sending payment.' },
  { num: '04', title: 'Receive payment instructions', desc: 'Get verified payment details directly from @Phamouxetv on Telegram.' },
];

export interface RoiTier {
  credits: number;
  cost: number;
  label: string;
}

export const ROI_CREDIT_TIERS: RoiTier[] = [
  { credits: 120, cost: 300, label: '120 Credits ($300)' },
  { credits: 250, cost: 550, label: '250 Credits ($550)' },
  { credits: 500, cost: 1100, label: '500 Credits ($1,100)' },
];

export interface CustomTvApp {
  platform: string;
  tech: string;
  description: string;
  bullets: string[];
}

export const CUSTOM_TV_APPS: CustomTvApp[] = [
  {
    platform: 'Roku App Development',
    tech: 'BrightScript & SceneGraph',
    description:
      'Custom native Roku channel app with sleek vertical sidebar navigation designed for TV remotes.',
    bullets: [
      'Vertical sidebar remote-friendly layout',
      'M3U / Xtream Codes API login integration',
      'Full-width movie & series poster carousel',
    ],
  },
  {
    platform: 'Samsung Tizen TV App',
    tech: 'Tizen OS Native',
    description:
      'Custom Smart TV application for Samsung Tizen OS with custom branded login portal and logo badge.',
    bullets: [
      'Custom branded sign-in screen',
      'Hardware-accelerated 4K video playback',
      'TV remote D-pad navigation',
    ],
  },
  {
    platform: 'LG webOS TV App',
    tech: 'webOS Smart TV',
    description:
      'Native LG webOS application featuring Magic Remote pointer support and smooth 4K playback.',
    bullets: [
      'Magic Remote cursor & pointer support',
      'LG Content Store deployment guidance',
      'Fast channel switching & EPG layout',
    ],
  },
];

export interface AcademyModule {
  num: string;
  title: string;
  description: string;
}

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    num: '01',
    title: 'APK Decompiling & Graphic Customization',
    description:
      'Master APKTool to decompile Android APKs (IBO Ultra, XCIPTV, Smarters Pro), replace logos, splash screens, backgrounds, and customize UI layouts.',
  },
  {
    num: '02',
    title: 'DNS Hardcoding & Code Obfuscation',
    description:
      'Locate portal URL strings inside smali files, configure primary and backup DNS servers, and lock down your app so your server stays private.',
  },
  {
    num: '03',
    title: 'Web Admin Panel Setup & Hosting',
    description:
      'Deploy multi-tenant web admin panels on VPS hosting to update DNS remotely, send in-app announcements, and manage client access.',
  },
  {
    num: '04',
    title: '1-on-1 Mentorship & Client Delivery',
    description:
      'Step-by-step live guidance covering signing APKs, testing across Firestick & Android TV, and launching your own rebranding workflow.',
  },
];

export interface SetupGuideItem {
  platform: string;
  badge: string;
  steps: string[];
  ctaText: string;
  telegramMsg: string;
}

export const SETUP_GUIDES: SetupGuideItem[] = [
  {
    platform: 'Firestick & Android TV',
    badge: 'MOST POPULAR',
    steps: [
      'Install the Downloader app from the Amazon / Google Play Store.',
      'Enter the app downloader code provided after confirmation.',
      'Install your player app and enter your Username & Password.',
    ],
    ctaText: 'Get Firestick Setup Help',
    telegramMsg: 'Hi, I need Firestick / Android TV setup help.',
  },
  {
    platform: 'Samsung & LG Smart TV',
    badge: 'SMART TV',
    steps: [
      'Open the Content Store on your Samsung (Tizen) or LG (webOS) TV.',
      'Search and install IBO Player Pro or Smarters Pro.',
      'Select Xtream Codes API and enter the portal details we send you.',
    ],
    ctaText: 'Ask About Smart TV Setup',
    telegramMsg: 'Hi, I need Samsung / LG Smart TV setup details.',
  },
  {
    platform: 'Roku Channel App',
    badge: 'ROKU OS',
    steps: [
      'Sign in to your Roku account from a mobile or desktop browser.',
      'Open Add Channel with Code inside account settings.',
      'Enter the channel access details provided via Telegram or WhatsApp.',
    ],
    ctaText: 'Ask About Roku Setup',
    telegramMsg: 'Hi, can you help me set up on Roku?',
  },
  {
    platform: 'Apple TV & iPhone / iPad',
    badge: 'APPLE OS',
    steps: [
      'Download Smarters Pro or a compatible iOS player from the App Store.',
      'Tap Add Xtream Codes API user account.',
      'Enter your Portal URL, Username, and Password to start watching.',
    ],
    ctaText: 'Ask About iOS Setup',
    telegramMsg: 'Hi, I need iOS / Apple TV setup help.',
  },
  {
    platform: 'MAG & Formuler STB',
    badge: 'STB PORTAL',
    steps: [
      'Locate your device MAC Address (00:1A:79:XX:XX:XX) in settings.',
      'Send your MAC Address to us on Telegram or WhatsApp to register.',
      'Enter the portal URL we provide and reload your portal.',
    ],
    ctaText: 'Register MAG / Formuler',
    telegramMsg: 'Hi, I want to register my MAG / Formuler MAC address.',
  },
  {
    platform: 'Windows PC & Mac OS',
    badge: 'DESKTOP',
    steps: [
      'Install Smarters Desktop or VLC Media Player on Windows or macOS.',
      'Paste your M3U Plus link or Xtream Codes API login.',
      'Stream live channels, sports, and VOD with EPG support.',
    ],
    ctaText: 'Get Desktop Setup Help',
    telegramMsg: 'Hi, I need Windows / Mac setup help.',
  },
];

export const ORDER_PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Select Service or Quote',
    description: 'Pick a Subscription, Panel, Restream, App Rebrand, or request a custom technical quote.',
  },
  {
    step: '02',
    title: 'Order Reference Created',
    description: 'Your order is assigned a tracked reference ID inside your Client Portal with WhatsApp & Telegram sync.',
  },
  {
    step: '03',
    title: 'Submit Payment Proof',
    description: 'Upload your manual payment receipt or transaction reference directly in your Portal for verification.',
  },
  {
    step: '04',
    title: 'Fast Provisioning',
    description: 'Once verified by Famous Media Technologies, your credentials, panel credits, or APK build are delivered.',
  },
];

export const SERVER_SOLUTIONS_FEATURES = [
  {
    tag: 'ARCHITECTURE',
    title: 'Full IPTV Server & Panel Engineering',
    description: 'Complete Xtream UI / XUI One main server + load balancer deployment with clean database tuning.',
    bullets: ['Main Server + Multi-Node Load Balancers', '10Gbps Unmetered Streaming Uplinks', 'Automated Backup & Failover Sync'],
    categoryParam: 'Full IPTV Server Deployment',
  },
  {
    tag: 'CDN & EDGE',
    title: 'Multi-Region Delivery & Anti-Freeze',
    description: 'Low-latency edge routing across Europe, North America, and UK to keep peak match-day streams smooth.',
    bullets: ['Geo-Routed Load Balancing', 'Hardware Transcoding / NVENC', 'Real-Time Uptime & Bitrate Monitoring'],
    categoryParam: 'Dedicated Restream / VPS Cluster',
  },
];

export const DRM_SOLUTIONS_FEATURES = [
  {
    tag: 'STREAM SECURITY',
    title: 'Tokenization & Anti-Restream Lock',
    description: 'Protect live channels and VOD libraries against unauthorized scraping, hotlinking, and panel leaks.',
    bullets: ['Signed Tokenized Playback URLs', 'IP / Country & User-Agent Locking', 'Layer-7 Anti-DDoS Firewall Rules'],
    categoryParam: 'DRM & Stream Security Engineering',
  },
  {
    tag: 'APP PROTECTION',
    title: 'Encrypted DNS & Hardened Rebrands',
    description: 'Shield your custom APK or Smart TV player from decompilation and expose zero raw server IPs.',
    bullets: ['Hidden Backend Portal Endpoints', 'Hardened APK Signing & Package Lock', 'Multi-DNS Failover Switching'],
    categoryParam: 'App Rebranding & Custom Portal Setup',
  },
];

export const QUOTE_CATEGORIES = [
  'Full IPTV Server Deployment',
  'Dedicated Restream / VPS Cluster',
  'DRM & Stream Security Engineering',
  'App Rebranding & Custom Portal Setup',
  'Wholesale Reseller Panel Volume',
  'Custom Smart TV App (Samsung / LG / Roku)',
];

export interface LearningGuide {
  id: string;
  category: 'Logo & Splash Prep' | 'Android TV Setup' | 'Smart TV Setup' | 'App Configuration' | 'Technical Guides';
  title: string;
  readTime: string;
  summary: string;
  steps: string[];
}

export const LEARNING_GUIDES: LearningGuide[] = [
  {
    id: 'logo-prep',
    category: 'Logo & Splash Prep',
    title: 'Preparing Logo & Splash Assets for $150 App Rebranding',
    readTime: '3 min read',
    summary: 'Follow our exact icon, banner, and background dimensions so your custom APK compiles cleanly on the first pass.',
    steps: [
      'Export your primary brand icon as a transparent PNG (512x512 or 1024x1024) with no cropped corners.',
      'Provide your Android TV banner graphic at 1280x720 with centered typography.',
      'Choose 1 primary brand accent hex colour plus your app package display name.',
      'Upload your logo directly inside your Client Portal order or send via @Phamouxetv.',
    ],
  },
  {
    id: 'android-tv-sideload',
    category: 'Android TV Setup',
    title: 'Installing Rebranded APKs on Firestick & Android TV',
    readTime: '4 min read',
    summary: 'How end-users and resellers distribute custom branded APK files via Downloader shortcodes in under 2 minutes.',
    steps: [
      'Open Settings > My Fire TV > Developer Options and turn on Install Unknown Apps for Downloader.',
      'Launch the Downloader app and enter your Famous Media APK link or numeric Downloader code.',
      'Accept the APK installer prompt and launch your newly branded player icon.',
      'Sign in using the customer username & password from your reseller panel.',
    ],
  },
  {
    id: 'smart-tv-ibo',
    category: 'Smart TV Setup',
    title: 'Linking Samsung Tizen & LG webOS Smart TVs via IBO / Smarters',
    readTime: '4 min read',
    summary: 'Activate and load playlists cleanly on Samsung and LG Smart TVs without extra streaming hardware.',
    steps: [
      'Install IBO Player Pro, IBO Glass 43, or IPTV Smarters Pro from the Samsung or LG app store.',
      'Note the on-screen Device ID & Device Key (or select Xtream Codes API login).',
      'Enter your Famous Media Technologies portal URL, username, and password.',
      'Restart the TV app once to pull full EPG guide and VOD categories.',
    ],
  },
  {
    id: 'multi-dns-failover',
    category: 'App Configuration',
    title: 'Configuring Multi-DNS Portal Switching for Zero Downtime',
    readTime: '5 min read',
    summary: 'Prevent ISP throttling and maintain instant server failover by linking multiple backup portal URLs.',
    steps: [
      'Avoid hardcoding raw numeric IP addresses inside APK source strings.',
      'Point primary and backup domains behind Cloudflare proxy records where supported.',
      'Test ISP mobile data vs fiber broadband routing across target regions.',
    ],
  },
  {
    id: 'manual-payment-verification',
    category: 'Technical Guides',
    title: 'How Our 4-Step Order & Payment Proof Pipeline Works',
    readTime: '2 min read',
    summary: 'Understand how quotes, order references, manual payment receipts, and fast provisioning flow inside your Portal.',
    steps: [
      'Place an order or technical quote from your Portal or Request Quote page.',
      'Complete payment via your agreed method (Binance Pay / Crypto / Wire / Transfer) and note your transaction hash or reference.',
      'Click Submit Payment Proof inside Portal > My Orders and attach your receipt screenshot.',
      'Receive automated Telegram + in-app notification the moment provisioning goes live.',
    ],
  },
];

