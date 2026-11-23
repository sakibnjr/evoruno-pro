export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  theme: 'food' | 'fintech' | 'architecture' | 'habit';
  headline: string;
  subline: string;
  ctaLabel: string;
  image?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: 'website' | 'mobile' | 'seo' | 'design' | 'ecommerce' | 'ai';
  href: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: 'discover' | 'plan' | 'build' | 'launch';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const HERO_BENEFITS = [
  { name: 'Fast Loading', key: 'speed' },
  { name: 'Mobile Friendly', key: 'mobile' },
  { name: 'Ranks on Google', key: 'google' },
  { name: 'Easy to Manage', key: 'manage' },
  { name: 'Safe & Secure', key: 'secure' },
  { name: 'Ongoing Support', key: 'support' },
] as const;

export const METRICS: MetricItem[] = [
  { value: '30+', label: 'Projects Completed' },
  { value: '20+', label: 'Happy Business Owners' },
  { value: '3+', label: 'Years Helping Clients' },
  { value: '100%', label: 'On-Time Delivery' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce-platform',
    title: 'Online Grocery Store',
    category: 'Food & Delivery',
    theme: 'food',
    headline: 'Fresh Food\nDelivered Fast',
    subline: 'Easy online ordering & same-day home delivery.',
    ctaLabel: 'Order Fresh',
    image: '/images/project-food.png',
  },
  {
    id: 'financial-web-app',
    title: 'Easy Banking App',
    category: 'Finance & Payments',
    theme: 'fintech',
    headline: 'Simple Money\nManagement',
    subline: 'Send money, track spending, and pay bills in seconds.',
    ctaLabel: 'Get Started',
  },
  {
    id: 'corporate-website',
    title: 'Real Estate Website',
    category: 'Property & Homes',
    theme: 'architecture',
    headline: 'Find Your\nNext Space\nWith Ease',
    subline: 'Browse verified homes, offices, and virtual tours.',
    ctaLabel: 'View Properties',
    image: '/images/project-architecture.png',
  },
  {
    id: 'mobile-application',
    title: 'Daily Habit App',
    category: 'Health & Lifestyle',
    theme: 'habit',
    headline: 'Track Habits\nFeel Better Daily',
    subline: 'Simple reminders, daily goals, and progress tracking.',
    ctaLabel: 'Try Free',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Business Websites',
    description:
      'Clean, fast websites that make your business look professional and turn visitors into paying customers.',
    features: [
      'Company & Service Websites',
      'Looks Great on All Phones',
      'Loads in Just Seconds',
      'Easy Contact & Booking Forms',
    ],
    icon: 'website',
    href: '/services#website-development',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile Apps (iOS & Android)',
    description:
      'Easy-to-use mobile apps for iPhone and Android so customers can book, buy, and stay connected anywhere.',
    features: [
      'iPhone & Android Apps',
      'Simple, Friendly Screens',
      'Customer Alerts & Notifications',
      'App Store Launch & Updates',
    ],
    icon: 'mobile',
    href: '/services#mobile-app-development',
  },
  {
    id: 'seo-services',
    title: 'Google Ranking (SEO)',
    description:
      'Help more customers find your business first when they search for your services on Google.',
    features: [
      'Show Up Higher on Google',
      'Google Maps & Local Listing',
      'Clear, Helpful Website Copy',
      'Monthly Visitor & Growth Reports',
    ],
    icon: 'seo',
    href: '/services#seo-services',
  },
  {
    id: 'ui-ux-design',
    title: 'Website Redesign & Look',
    description:
      'Upgrade an old or confusing website with a fresh, modern look that is effortless for customers to use.',
    features: [
      'Fresh, Modern Visual Style',
      'Clear Menus & Page Flow',
      'See Previews Before We Build',
      'Designed Around Your Brand',
    ],
    icon: 'design',
    href: '/services#ui-ux-design',
  },
  {
    id: 'ecommerce-solutions',
    title: 'Online Stores (E-commerce)',
    description:
      'Sell your products online 24/7 with an easy shop where customers can browse, pay, and order smoothly.',
    features: [
      'Product Pages & Shopping Cart',
      'Card & Mobile Wallet Payments',
      'Easy Order & Stock Tracking',
      'Fast, Simple Checkout',
    ],
    icon: 'ecommerce',
    href: '/services#ecommerce-solutions',
  },
  {
    id: 'ai-automation',
    title: 'Smart Chat & Automation',
    description:
      'Save hours every week with instant customer chat replies, automatic booking reminders, and helpful tools.',
    features: [
      '24/7 Instant Customer Chat',
      'Automatic Booking & Email Replies',
      'Connects With Your Daily Tools',
      'Less Manual Follow-Up Work',
    ],
    icon: 'ai',
    href: '/services#ai-automation',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: '1. Listen & Understand',
    description: 'We learn about your business, your customers, and what you want to achieve.',
    icon: 'discover',
  },
  {
    step: '02',
    title: '2. Clear Plan & Price',
    description: 'We give you a simple page plan, timeline, and fixed cost with no surprises.',
    icon: 'plan',
  },
  {
    step: '03',
    title: '3. Design & Build',
    description: 'We build your website or app and show you live previews for your feedback.',
    icon: 'build',
  },
  {
    step: '04',
    title: '4. Launch & Support',
    description: 'We take everything live and stay available for updates, help, and care.',
    icon: 'launch',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What can Evoruno build for my business?',
    answer:
      'We build business websites, online stores, and mobile apps for iPhone and Android, and we help your business rank higher on Google so more customers find and contact you.',
  },
  {
    question: 'How much will my website or app cost?',
    answer:
      'The cost depends on what you need. A simple business website costs less than an online store or custom mobile app. After a short chat, we give you a clear, fixed price before any work starts.',
  },
  {
    question: 'How long does it take to finish?',
    answer:
      'A standard business website usually takes 2 to 4 weeks from start to launch. Larger online stores or mobile apps typically take 6 to 10 weeks.',
  },
  {
    question: 'Can you fix or redesign my existing website?',
    answer:
      'Yes! If your current website looks outdated, loads slowly, or is hard to use on phones, we can give it a clean modern upgrade without losing your Google presence.',
  },
  {
    question: 'Will I be able to edit text and photos myself?',
    answer:
      'Yes. We make it easy for you to update text, prices, and photos anytime without touching code, and we walk you through how everything works.',
  },
  {
    question: 'Do you help after the website goes live?',
    answer:
      'Always. We offer ongoing care, security updates, backups, and quick changes whenever you need support after launch.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Just click “Start Your Project” or “Let’s Talk” and share a few lines about your business. We will reply within 24 hours to schedule a friendly, no-pressure call.',
  },
];

export const EVORUNO_PILLARS = [
  { letter: 'E', word: 'Evolution', detail: 'Helping your business stay modern and ahead of competitors.' },
  { letter: 'V', word: 'Vision', detail: 'Clear planning focused on real customers and real sales.' },
  { letter: 'O', word: 'Optimization', detail: 'Fast loading speeds and simple steps from visit to inquiry.' },
  { letter: 'R', word: 'Research', detail: 'Designs built around how real people browse and buy.' },
  { letter: 'U', word: 'Unity', detail: 'Your logo, message, and website working together smoothly.' },
  { letter: 'N', word: 'Next-generation', detail: 'Reliable, future-ready tools that grow with your company.' },
  { letter: 'O', word: 'Opportunities', detail: 'Turning online visitors into lasting business growth.' },
];
