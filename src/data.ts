import { SitemapNode, UserJourneyStep, CopywritingGuide } from "./types";

export const SITEMAP_PAGES: SitemapNode[] = [
  {
    id: "home",
    title: "1. Homepage",
    purpose: "The core hub that hooks owners, positions SabayPOS as the #1 trustworthy local solution, and instantly filters traffic into core industry segments.",
    keyElements: [
      "Hero with 10s value explanation",
      "Interactive KHQR scan & receipt simulator",
      "One-click industry filter (Cafe vs. Mart)",
      "Local social proof (ABA pay, 1,200+ local stores)",
      "Live ROI Calculator widget"
    ],
    conversionAction: "Book a Free 15-Min Demo / On-site Trial",
    difficulty: "Medium"
  },
  {
    id: "restaurant",
    title: "2. Restaurant & Cafe Feature Page",
    purpose: "Overcoming food waste, kitchen miscommunication, manual order books, and cashier theft for food businesses.",
    keyElements: [
      "Kitchen Display System (KDS) preview",
      "Table status visual management grid",
      "Raw ingredient inventory tracking details",
      "Employee shift and register-close reports"
    ],
    conversionAction: "Get Customized Cafe POS Quote",
    difficulty: "Easy"
  },
  {
    id: "retail",
    title: "3. Retail & Minimart Feature Page",
    purpose: "Addressing huge inventory counts, barcode scanning speed, supplier restock alerts, and multi-variant items.",
    keyElements: [
      "Barcode search & scanner import demo",
      "Low-stock auto-reorder sheets",
      "Profit-margin checking reports",
      "Supplier management cards"
    ],
    conversionAction: "Request Custom Retail Demo",
    difficulty: "Easy"
  },
  {
    id: "pricing",
    title: "4. Practical Pricing Page",
    purpose: "Full transparency tailored to Cambodian businesses (monthly vs. annual in USD/KHR) with absolute risk reversal.",
    keyElements: [
      "Standard plan for single boutique/cafe",
      "Growth plan for multi-branch brands",
      "Explicit hardware compatibility guide",
      "FAQ focusing on 'No hidden commissions'"
    ],
    conversionAction: "Start 14-Day Free Trial",
    difficulty: "Easy"
  },
  {
    id: "demos",
    title: "5. Cambodia Success Stories (Case Studies)",
    purpose: "Massive trust building using hyper-local context. Converts skeptics by showing peers who modernised.",
    keyElements: [
      "Phnom Penh Cafe video story (+32% profit)",
      "Siem Reap Minimart case study (prevented $400/mo cash leak)",
      "Customer video quotes in Khmer language"
    ],
    conversionAction: "Talk to our Local Support Specialist",
    difficulty: "Medium"
  }
];

export const USER_JOURNEY: UserJourneyStep[] = [
  {
    stage: "1. Discovery (Facebook / Search)",
    userThoughts: "My shop is busy but I don't know my actual daily profit. Sometimes items disappear and my staff spends 2 hours every night calculating on paper.",
    sabayPosAction: "Target with informative Facebook articles in Khmer on '5 Ways Phnom Penh Retailers Lose Money on Paper Books' leading to our homepage.",
    leakageProtection: "Addresses the active pain point by showing a clean mobile dashboard they can monitor remotely from home."
  },
  {
    stage: "2. First Visit (Homepage)",
    userThoughts: "Does this actually work in Cambodia? Does it connect with ABA Pay KHQR or do I need to enter values manually? Will my floor staff understand how to click it?",
    sabayPosAction: "Show dynamic KHQR scanner animation right in the hero. Present a neat receipt printed with Khmer fonts.",
    leakageProtection: "Visual trust! Showing immediate local context answers the trust barrier in 5 seconds."
  },
  {
    stage: "3. Engagement (ROI Calculator)",
    userThoughts: "Is this POS software too expensive for me? I only make a few thousand dollars a month. Is it worth the setup cost?",
    sabayPosAction: "Provide an open slider calculator that estimates time saved on reports and money saved on inventory shrinkage.",
    leakageProtection: "Interactive proof makes the platform pay for itself in the owner's mind before they spend anything."
  },
  {
    stage: "4. Friction Removal (FAQ / Proof)",
    userThoughts: "What happens if our electricity in Siem Reap drops or WiFi goes offline? Will we lose our sales?",
    sabayPosAction: "Address this explicitly with a prominent offline safety badge: '100% Offline Mode. Sells keep tracking. Auto-syncs when WiFi returns.'",
    leakageProtection: "Pre-empts objections. Reassures them that SabayPOS has tailored hardware/software designed for Cambodia's real conditions."
  },
  {
    stage: "5. Conversion (Free On-site Booking)",
    userThoughts: "I like this, but I'm not good with computers. I want someone to actually show me how it works on a real tablet.",
    sabayPosAction: "Offer free on-site demo anywhere in Phnom Penh and major provincial towns. Our team brings a trial tablet to their shop.",
    leakageProtection: "Removes technical fear entirely. Low-friction lead capture asking only for Phone Number and Shop Type."
  }
];

export const COPYWRITING_PLAYBOOK: CopywritingGuide[] = [
  {
    section: "Hero Headline & Hook",
    originalGoal: "Grab immediate attention, define the SaaS class, and localize the solution.",
    headline: "Stop Cash Leakage & Track Profits Instantly with Cambodia's Smartest Restaurant & Retail POS",
    subheadline: "Designed for small cafes, marts, and boutiques in Cambodia. Fully integrated with ABA KHQR payment, tracks inventory live, and works 100% offline. Zero setup fees.",
    ctaText: "Book Free 15-Min On-site Demo",
    customerBenefits: [
      "Fully bilingual setup: Khmer & English",
      "No hidden commission fees - Keep 100% of your sales",
      "Set up in less than 10 minutes on your existing tablet or phone"
    ],
    psychologicalTriggers: [
      "Loss Aversion: 'Stop Cash Leakage' targets the owner's pain of missing income.",
      "Technical Ease: 'Existing tablet/phone' and '10-min setup' eliminate high-tech fear.",
      "Localization: Mentioning 'ABA KHQR' establishes authentic local utility."
    ]
  },
  {
    section: "High-Value KHQR Automated Payments",
    originalGoal: "Detail the most requested fintech capability in a language focused on efficiency.",
    headline: "Scan and Receive Instant Confirmations - No More Fake Screenshots",
    subheadline: "Your SabayPOS screen automatically generates a secure, dynamic KHQR code (both KHR and USD). When the customer pays, your POS system instantly chimes and prints a receipt, stopping staff-payment fraud.",
    ctaText: "See How KHQR Sync Works",
    customerBenefits: [
      "Eliminates manual entry errors at the counter",
      "No need to check your own phone for payment notifications",
      "Works with all major Cambodian banks via Bakong"
    ],
    psychologicalTriggers: [
      "Identity Protection: 'Stop fake screenshots' addresses a huge anxiety of local retail owners.",
      "Convenience: 'Hands-off confirmation' saves precious seconds per customer during rush hours."
    ]
  },
  {
    section: "Real-time Remote Tracking",
    originalGoal: "Address the owner's desire to enjoy freedom without losing grip on their cash flow.",
    headline: "Monitor Your Shop Profit from Anywhere in Cambodia",
    subheadline: "You don't need to sit at the register all day. Log in from your mobile phone while traveling or staying home, and see live sales, stock levels, and daily profits.",
    ctaText: "Get Mobile Dashboard Demo",
    customerBenefits: [
      "Instant push notification on heavy sales",
      "Monitor employee clock-ins and voids",
      "Sync multi-outlet branches under one login"
    ],
    psychologicalTriggers: [
      "Autonomy & Freedom: Appeals directly to the dream of owning a business rather than running a job.",
      "Total Control: Real-time inventory levels prevent employees from selling unauthorized stock."
    ]
  }
];

export const CAMBODIA_PROVINCES = [
  "Phnom Penh",
  "Siem Reap",
  "Sihanoukville (Preah Sihanouk)",
  "Battambang",
  "Kampot",
  "Kandal",
  "Banteay Meanchey",
  "Kampong Cham",
  "Kampong Speu",
  "Takeo",
  "Pursat",
  "Kampong Chhnang",
  "Svay Rieng",
  "Prey Veng",
  "Kampong Thom",
  "Kratie",
  "Stung Treng",
  "Mondulkiri",
  "Ratanakiri",
  "Preah Vihear",
  "Koh Kong",
  "Kep",
  "Pailin",
  "Oddar Meanchey",
  "Tboung Khmum"
];
