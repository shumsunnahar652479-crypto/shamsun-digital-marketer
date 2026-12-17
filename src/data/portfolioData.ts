import purplePortraitImg from '../assets/images/shamsun_purple_portrait_1792125845025.jpg';
import corporatePortraitImg from '../assets/images/shamsun_portrait_pro_1792121184000.jpg';
import techGadgetsImg from '../assets/images/ai_cinematic_tech_gadget_1792413791739.jpg';
import ecommerceImg from '../assets/images/ecommerce_website_store_1792413810619.jpg';
import virtualTryonImg from '../assets/images/ai_virtual_tryon_ad_1792413829863.jpg';
import aiInfluencerImg from '../assets/images/ai_influencer_ugc_reels_1792413849514.jpg';
import metaPurpleImg from '../assets/images/project_meta_purple_1792125845645.jpg';
import aiPromoPurpleImg from '../assets/images/project_ai_promo_purple_1792125846263.jpg';
import analyticsCampaignImg from '../assets/images/analytics_ad_campaign_1792121185807.jpg';
import seoGrowthImg from '../assets/images/seo_local_growth_1792121186478.jpg';
import videoCreationImg from '../assets/images/ai_video_ad_creation_1792121186957.jpg';

export {
  purplePortraitImg,
  corporatePortraitImg,
  techGadgetsImg,
  ecommerceImg,
  virtualTryonImg,
  aiInfluencerImg,
  metaPurpleImg,
  aiPromoPurpleImg,
  analyticsCampaignImg,
  seoGrowthImg,
  videoCreationImg
};

export const STEM_ASSET_MAP: Record<string, string> = {
  'ai_cinematic_tech_gadget_1792413791739': techGadgetsImg,
  'ecommerce_website_store_1792413810619': ecommerceImg,
  'ai_virtual_tryon_ad_1792413829863': virtualTryonImg,
  'ai_influencer_ugc_reels_1792413849514': aiInfluencerImg,
  'shamsun_purple_portrait_1792125845025': purplePortraitImg,
  'shamsun_portrait_pro_1792121184000': corporatePortraitImg,
  'project_meta_purple_1792125845645': metaPurpleImg,
  'project_ai_promo_purple_1792125846263': aiPromoPurpleImg,
  'analytics_ad_campaign_1792121185807': analyticsCampaignImg,
  'seo_local_growth_1792121186478': seoGrowthImg,
  'ai_video_ad_creation_1792121186957': videoCreationImg,
};

export const PUBLIC_IMAGE_MAP: Record<string, string> = {
  'ai_cinematic_tech_gadget_1792413791739': '/images/ai_cinematic_tech_gadget_1792413791739.jpg',
  'ecommerce_website_store_1792413810619': '/images/ecommerce_website_store_1792413810619.jpg',
  'ai_virtual_tryon_ad_1792413829863': '/images/ai_virtual_tryon_ad_1792413829863.jpg',
  'ai_influencer_ugc_reels_1792413849514': '/images/ai_influencer_ugc_reels_1792413849514.jpg',
  'shamsun_purple_portrait_1792125845025': '/images/shamsun_purple_portrait_1792125845025.jpg',
  'shamsun_portrait_pro_1792121184000': '/images/shamsun_portrait_pro_1792121184000.jpg',
  'project_meta_purple_1792125845645': '/images/project_meta_purple_1792125845645.jpg',
  'project_ai_promo_purple_1792125846263': '/images/project_ai_promo_purple_1792125846263.jpg',
  'analytics_ad_campaign_1792121185807': '/images/analytics_ad_campaign_1792121185807.jpg',
  'seo_local_growth_1792121186478': '/images/seo_local_growth_1792121186478.jpg',
  'ai_video_ad_creation_1792121186957': '/images/ai_video_ad_creation_1792121186957.jpg',
};

/**
 * Returns a static public path fallback (/images/...) that works on any host including Vercel.
 */
export function getPublicFallbackUrl(
  url: string | undefined | null,
  defaultFallback: string = '/images/ai_cinematic_tech_gadget_1792413791739.jpg'
): string {
  if (!url) return defaultFallback;
  for (const [stem, publicPath] of Object.entries(PUBLIC_IMAGE_MAP)) {
    if (url.includes(stem)) {
      return publicPath;
    }
  }
  return defaultFallback;
}

export const ASSET_MAP: Record<string, string> = {
  // Direct file names & path variants
  'ai_cinematic_tech_gadget_1792413791739.jpg': techGadgetsImg,
  '/src/assets/images/ai_cinematic_tech_gadget_1792413791739.jpg': techGadgetsImg,
  '/images/ai_cinematic_tech_gadget_1792413791739.jpg': techGadgetsImg,
  'ecommerce_website_store_1792413810619.jpg': ecommerceImg,
  '/src/assets/images/ecommerce_website_store_1792413810619.jpg': ecommerceImg,
  '/images/ecommerce_website_store_1792413810619.jpg': ecommerceImg,
  'ai_virtual_tryon_ad_1792413829863.jpg': virtualTryonImg,
  '/src/assets/images/ai_virtual_tryon_ad_1792413829863.jpg': virtualTryonImg,
  '/images/ai_virtual_tryon_ad_1792413829863.jpg': virtualTryonImg,
  'ai_influencer_ugc_reels_1792413849514.jpg': aiInfluencerImg,
  '/src/assets/images/ai_influencer_ugc_reels_1792413849514.jpg': aiInfluencerImg,
  '/images/ai_influencer_ugc_reels_1792413849514.jpg': aiInfluencerImg,
  'shamsun_purple_portrait_1792125845025.jpg': purplePortraitImg,
  '/src/assets/images/shamsun_purple_portrait_1792125845025.jpg': purplePortraitImg,
  '/images/shamsun_purple_portrait_1792125845025.jpg': purplePortraitImg,
  'shamsun_portrait_pro_1792121184000.jpg': corporatePortraitImg,
  '/src/assets/images/shamsun_portrait_pro_1792121184000.jpg': corporatePortraitImg,
  '/images/shamsun_portrait_pro_1792121184000.jpg': corporatePortraitImg,
  'project_meta_purple_1792125845645.jpg': metaPurpleImg,
  '/src/assets/images/project_meta_purple_1792125845645.jpg': metaPurpleImg,
  'project_ai_promo_purple_1792125846263.jpg': aiPromoPurpleImg,
  '/src/assets/images/project_ai_promo_purple_1792125846263.jpg': aiPromoPurpleImg,
  'analytics_ad_campaign_1792121185807.jpg': analyticsCampaignImg,
  '/src/assets/images/analytics_ad_campaign_1792121185807.jpg': analyticsCampaignImg,
  'seo_local_growth_1792121186478.jpg': seoGrowthImg,
  '/src/assets/images/seo_local_growth_1792121186478.jpg': seoGrowthImg,
  'ai_video_ad_creation_1792121186957.jpg': videoCreationImg,
  '/src/assets/images/ai_video_ad_creation_1792121186957.jpg': videoCreationImg,
};

/**
 * Ensures an image URL functions seamlessly in both Vite development and production live builds (e.g. Vercel).
 * Converts any local filesystem reference (/src/assets/images/...) or database string to the real bundled Vite asset,
 * while preserving base64 uploads, external HTTP/HTTPS links, and valid production asset URLs.
 */
export function resolveImageUrl(url: string | undefined | null, fallback: string = techGadgetsImg): string {
  if (!url) return fallback;
  // User uploaded base64 data URL
  if (url.startsWith('data:image/')) return url;
  // External web URL
  if (url.startsWith('http://') || url.startsWith('https://')) return url;

  // 1. Stem matching against known project and portrait assets (handles hashed build filenames, local paths, and public paths)
  for (const [stem, asset] of Object.entries(STEM_ASSET_MAP)) {
    if (url.includes(stem)) {
      return asset;
    }
  }

  // 2. Direct map check
  if (ASSET_MAP[url]) return ASSET_MAP[url];

  // 3. Key search in url
  for (const [key, val] of Object.entries(ASSET_MAP)) {
    if (url.includes(key)) {
      return val;
    }
  }

  // 4. If it's already a valid root-relative or public asset path, keep it
  if (url.startsWith('/assets/') || url.startsWith('./assets/') || url.startsWith('/images/') || url.startsWith('./images/')) {
    return url;
  }

  // Fallback to safe asset if nothing matches
  return fallback;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: 'marketplace' | 'ads' | 'ai-video' | 'google' | 'leads' | 'ecommerce' | 'ai-ar-ads' | 'ai-ugc';
  categoryLabel: string;
  summary: string;
  image: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  tools: string[];
  clientIndustry: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
}

export const SHAMSUN_DATA = {
  personal: {
    name: "Mst. Shamsun Akter Shahida",
    firstName: "Shamsun",
    lastName: "Shahida",
    displayTitle: "Creative Digital Marketer",
    tagline: "I drive revenue & scalable business growth through Meta Ads, Google Ads, WordPress Design, On-Page & Local SEO, AI Video Ads & Lead Generation.",
    codeSlogan: "</ STRATEGY. ADS. CONVERSIONS />",
    phone: "01326-821781",
    intlPhone: "+880 1326-821781",
    email: "pro.shumsunahar@gmail.com",
    altEmail: "shumsunnahar652479@gmail.com",
    location: "Village Ulukhula, Kaligonj, Gazipur, Bangladesh",
    permanentLocation: "Village Chackkauria Taliya Para, Post Office Chackkauria Taliya Para-2110, Sreebardi, Sherpur, Bangladesh",
    fatherName: "Md. Abdul Basad",
    motherName: "Mst. Maya Begum",
    dob: "15 July 2003",
    nationality: "Bangladeshi",
    experienceYears: "4+",
    projectsDelivered: "150+",
    happyClients: "80+",
    technologiesCount: "12+",
    portraitImage: purplePortraitImg,
    corporateImage: corporatePortraitImg,
    objectiveEn: "Creative and result-oriented digital marketer specializing in social media marketing, Facebook Marketplace product listing, Facebook Ads & boosting, Google Ads, GA4 analytics, WordPress website design, on-page & local SEO, lead generation, data entry, and AI promotional video commercials.",
    objectiveBn: "ফেসবুক মার্কেটপ্লেস প্রোডাক্ট লিস্টিং, ফেসবুক অ্যাডস রান ও বুস্টিং, ওয়ার্ডপ্রেস ওয়েবসাইট ডিজাইন, অন-পেজ ও লোকাল এসইও, গুগল অ্যাডস ও অ্যানালিটিক্স, ইমেইল মার্কেটিং ও লিড জেনারেশন, ডাটা এন্ট্রি এবং এআই প্রমোশন ভিডিও অ্যাডসে দক্ষ ডিজিটাল মার্কেটার।",
  },
  coreExpertise: [
    "Facebook Ads & Boosting",
    "Google Ads & GA4",
    "WordPress Website Design",
    "On-Page SEO",
    "Local SEO & GBP",
    "FB Marketplace Listing",
    "FB Group Marketing",
    "Lead Generation",
    "Email Marketing",
    "AI Video Ads",
    "Data Entry",
  ],
  stats: [
    { value: "4+", label: "YEARS PRACTICAL TRAINING & EXP" },
    { value: "150+", label: "CAMPAIGNS & LISTINGS DELIVERED" },
    { value: "80+", label: "HAPPY CLIENTS SERVED" },
    { value: "12+", label: "MARKETING PLATFORMS & TOOLS" },
  ],
  services: [
    {
      number: "01",
      title: "FACEBOOK ADS & BOOSTING",
      description: "High-ROAS campaign architecture, pixel setup, targeted audience retargeting, and viral post boosting.",
      details: [
        "Full funnel ad setup (Awareness, Traffic, Leads, Conversions)",
        "Custom & Lookalike audience targeting",
        "Meta Pixel & CAPI event tracking",
        "Post boosting & engagement scaling"
      ],
      icon: "Megaphone"
    },
    {
      number: "02",
      title: "FB MARKETPLACE & GROUP MARKETING",
      description: "High-ranking product listings with optimized keywords, active buyer outreach, and targeted group promotion.",
      details: [
        "SEO-optimized marketplace title & tag listings",
        "High-conversion image formatting & descriptions",
        "Targeted niche Facebook group marketing & discussions",
        "Fast buyer message conversion to confirmed orders"
      ],
      icon: "ShoppingBag"
    },
    {
      number: "03",
      title: "GOOGLE ADS & GA4 ANALYTICS",
      description: "Capture high-intent buyers searching on Google with precision PPC campaigns and Google Analytics 4 dashboards.",
      details: [
        "Google Search, Display & Performance Max ads",
        "Negative keyword optimization to prevent wasted budget",
        "GA4 conversion events & e-commerce revenue tracking",
        "Quality Score improvement to lower CPC"
      ],
      icon: "Search"
    },
    {
      number: "04",
      title: "LEAD GENERATION & EMAIL MARKETING",
      description: "Predictable B2B & B2C customer acquisition funnels, targeted email sequences, and high-value lead capture.",
      details: [
        "Meta Instant Lead Forms & landing opt-ins",
        "Automated email welcome sequences & newsletters",
        "Verified prospect contact list building",
        "Cold outreach workflows on LinkedIn"
      ],
      icon: "MailCheck"
    },
    {
      number: "05",
      title: "DATA ENTRY & CRM MANAGEMENT",
      description: "Meticulous data entry, spreadsheet modeling in Excel/Google Sheets, customer record hygiene, and database entry.",
      details: [
        "E-commerce product catalog data entry & categorization",
        "Lead database cleaning & validation",
        "Google Sheets & Excel automated formulas",
        "CRM contact synchronization & weekly reporting"
      ],
      icon: "Database"
    },
    {
      number: "06",
      title: "AI PROMOTIONAL VIDEO ADS",
      description: "Viral AI-generated commercial video ads engineered for Facebook Reels, Instagram, TikTok, and YouTube.",
      details: [
        "Prompt-engineered cinematic product commercials",
        "Attention-grabbing 3-second hook scripts",
        "AI voiceovers, sound design, and animated subtitles",
        "Vertical 9:16 reels for maximum social reach"
      ],
      icon: "Video"
    }
  ],
  projects: [
    {
      id: "ai-cinematic-tech-gadgets",
      number: "01",
      title: "AI Cinematic Video Commercials for Tech Gadgets",
      category: "ai-video",
      categoryLabel: "AI Video & 3D Commercials",
      summary: "Directed prompt-engineered 4K cinematic commercial video ads for cutting-edge smart gadgets, holographic wearables, and audio tech. Scaled across Meta Reels, TikTok, and YouTube with 8.4x ROAS and 2.4M+ viral impressions.",
      image: techGadgetsImg,
      metrics: [
        { label: "Total Reach", value: "2.4M+ Views" },
        { label: "Ad ROAS", value: "8.4x" },
        { label: "Cost Per 3s View", value: "$0.007" },
        { label: "Gadgets Scaled", value: "45+ Products" }
      ],
      deliverables: ["Runway Gen-3 & Midjourney Prompts", "3-Second Hook Video Engineering", "Holographic Motion & Sound Design", "Multi-Platform 9:16 & 16:9 Cutdowns"],
      tools: ["Generative AI Video", "Midjourney", "CapCut Pro", "Meta Ads Manager", "ElevenLabs AI"],
      clientIndustry: "Consumer Tech & Smart Electronics"
    },
    {
      id: "ecommerce-website-scaling",
      number: "02",
      title: "E-commerce Website",
      category: "ecommerce",
      categoryLabel: "E-Commerce Website & Funnel",
      summary: "Architected high-converting e-commerce web storefront and dynamic product catalog funnel integrated with Facebook Marketplace, Meta Pixel, and automated abandoned checkout flows, generating $210,000+ in trackable sales.",
      image: ecommerceImg,
      metrics: [
        { label: "Store Revenue", value: "$210,480" },
        { label: "Conversion Rate", value: "4.2%" },
        { label: "Marketplace Leads", value: "1,200+ Inquiries" },
        { label: "Avg Order Value", value: "$138" }
      ],
      deliverables: ["Full E-commerce Store Optimization", "Meta Catalog & Dynamic Retargeting", "Facebook Marketplace Product Listings", "Automated Cart Recovery Funnels"],
      tools: ["Shopify / Web Store", "Facebook Marketplace", "Meta Pixel & CAPI", "Google Analytics 4", "Klaviyo"],
      clientIndustry: "E-Commerce & Retail Brands"
    },
    {
      id: "ai-virtual-tryon-campaign",
      number: "03",
      title: "AI-Powered Virtual Try-On Ad Campaign",
      category: "ai-ar-ads",
      categoryLabel: "AI Virtual Try-On & AR Ads",
      summary: "Pioneered interactive AI-powered virtual try-on ad campaigns and AR digital wardrobe overlays for fashion and lifestyle brands, boosting user ad engagement by 185% with 12,500+ interactive try-on sessions.",
      image: virtualTryonImg,
      metrics: [
        { label: "Interactive Try-Ons", value: "12,500+" },
        { label: "Engagement Rate", value: "+185%" },
        { label: "ROAS Achieved", value: "6.8x" },
        { label: "CPA Reduction", value: "-44%" }
      ],
      deliverables: ["AI Virtual Try-On Creative Concept", "AR Mobile Camera Ad Filters", "Interactive Instagram & TikTok Story Ads", "Real-Time Purchase Tracking"],
      tools: ["Spark AR / AI Vision", "Meta Ads Manager", "TikTok Creative Center", "Photoshop AI", "GA4 Tracking"],
      clientIndustry: "Apparel, Eyewear & Lifestyle"
    },
    {
      id: "autonomous-ai-influencer-ugc",
      number: "04",
      title: "Autonomous AI Influencer UGC Reels Generator",
      category: "ai-ugc",
      categoryLabel: "Autonomous AI Influencer & UGC",
      summary: "Created automated AI influencer personas and autonomous UGC video reels system for multi-channel product marketing. Generates dozens of viral organic-style video hooks weekly with zero studio filming costs.",
      image: aiInfluencerImg,
      metrics: [
        { label: "UGC Reels Made", value: "120+ Videos" },
        { label: "Organic Views", value: "3.8M+ Reach" },
        { label: "Production Savings", value: "82% Lower Cost" },
        { label: "Ad Click-Through", value: "4.9% CTR" }
      ],
      deliverables: ["Custom AI Digital Persona Design", "Viral Hook Script Generation", "Automated Lip-Sync & Voice Cloning", "TikTok & Meta Reels Ad Syndication"],
      tools: ["Generative AI Avatars", "HeyGen / D-ID", "CapCut Pro", "Meta Business Suite", "TikTok Ads"],
      clientIndustry: "Direct-to-Consumer & App Tech"
    }
  ] as Project[],
  toolkit: [
    { name: "Meta Ads", icon: "Share2", category: "Ads" },
    { name: "FB Marketplace", icon: "ShoppingBag", category: "Commerce" },
    { name: "Google Ads", icon: "Search", category: "PPC" },
    { name: "GA4 Analytics", icon: "BarChart3", category: "Data" },
    { name: "AI Video", icon: "Video", category: "Creative" },
    { name: "Lead Gen", icon: "Target", category: "Growth" },
    { name: "Email Marketing", icon: "Mail", category: "Outreach" },
    { name: "Data Entry", icon: "Database", category: "Operations" },
    { name: "Excel / Sheets", icon: "FileSpreadsheet", category: "Analytics" },
    { name: "Local SEO & GBP", icon: "MapPin", category: "SEO" },
    { name: "Canva Pro", icon: "Palette", category: "Design" },
    { name: "CapCut Pro", icon: "Film", category: "Video" },
  ],
  workProcess: [
    {
      step: "01",
      title: "DISCOVER",
      desc: "Understanding your products, target buyers, competitive landscape, and growth goals."
    },
    {
      step: "02",
      title: "STRATEGY & ASSETS",
      desc: "Optimizing marketplace listings, crafting AI promo video scripts, and setting up ad funnels."
    },
    {
      step: "03",
      title: "LAUNCH & OPTIMIZE",
      desc: "Running targeted ad campaigns, monitoring group engagement, and A/B testing ad copy."
    },
    {
      step: "04",
      title: "DELIVER & SCALE",
      desc: "Transparent GA4 analytics, lead handover via data entry, and scaling winning campaigns."
    }
  ],
  education: [
    {
      exam: "BA (Bachelor of Arts)",
      group: "Humanities",
      institution: "National University",
      year: "Running",
      result: "3rd Year",
      status: "In Progress"
    },
    {
      exam: "HSC (Higher Secondary Certificate)",
      group: "Business Management (Computer Operation)",
      institution: "Bangladesh Technical Education Board (BTEB)",
      year: "2021",
      result: "GPA 4.67 / 5.00",
      status: "Completed (Distinction)"
    },
    {
      exam: "SSC (Secondary School Certificate)",
      group: "Humanities",
      institution: "Dhaka Board",
      year: "2019",
      result: "GPA 2.72 / 5.00",
      status: "Completed"
    }
  ],
  experience: [
    {
      role: "Freelance Digital Marketer & Growth Strategist",
      organization: "Remote & Client Growth Partner",
      type: "Self-Employed / Remote",
      duration: "2023 - Present",
      status: "Active",
      responsibilities: [
        "Facebook Marketplace product listings, keyword optimization, and buyer message conversion.",
        "Meta Ads Manager campaign architecture, post boosting, and custom audience retargeting.",
        "Google Ads Search & Display campaigns with Google Analytics 4 (GA4) conversion tracking.",
        "AI-generated promotional video commercials and viral reels for local and e-commerce brands.",
        "Email marketing automation, B2B lead generation, and spreadsheet data entry management."
      ],
      highlights: [
        "Consistently maintained 4x-6.4x average ROAS on e-commerce paid campaigns",
        "Ranked over 120+ products on Facebook Marketplace",
        "Pioneered AI video ad hooks reducing CPA by 38%"
      ]
    },
    {
      role: "Freelancing Training — Digital Marketing Course",
      organization: "E-learning & Earning Ltd.",
      type: "Professional Certification & Practical Training",
      duration: "Completed",
      status: "Certified",
      responsibilities: [
        "Social Media Marketing: Facebook, Instagram, YouTube, and LinkedIn optimization.",
        "Paid Advertising: Hands-on Facebook Ads, post boosting, and Google Ads management.",
        "AI Content Creation: AI video ads and promotional video production for businesses.",
        "Analytics & SEO: GA4 setup, on-page, local and technical SEO, and GBP optimization."
      ],
      highlights: [
        "Graduated with distinction across all practical campaign simulation modules",
        "Earned comprehensive certification recognized across freelancing ecosystems"
      ]
    }
  ],
  skills: {
    socialMedia: [
      { name: "Facebook Marketplace Listings", level: 96 },
      { name: "Facebook Ads & Boosting", level: 94 },
      { name: "Facebook Group Marketing", level: 92 },
      { name: "AI Video Ads & Promotions", level: 90 },
      { name: "Instagram & YouTube Marketing", level: 86 },
    ],
    digitalMarketing: [
      { name: "High-Intent Lead Generation", level: 94 },
      { name: "Google Ads (Search & Display)", level: 88 },
      { name: "Google Analytics 4 (GA4)", level: 90 },
      { name: "Email Marketing Sequences", level: 86 },
      { name: "Data Entry & Excel Management", level: 95 },
    ],
    seoAndWeb: [
      { name: "Local SEO & GBP (GMB) Optimization", level: 92 },
      { name: "On-Page SEO & Content Strategy", level: 88 },
      { name: "Landing Page & Funnel Design", level: 86 },
      { name: "Pixel & CAPI Tracking Setup", level: 90 },
    ]
  },
  faqs: [
    {
      question: "How do you optimize Facebook Marketplace product listings?",
      answer: "I conduct buyer keyword research for title tags, optimize high-converting multi-angle product photography, write compelling bulleted descriptions with clear pricing, and respond rapidly to inquiries to convert leads into sales."
    },
    {
      question: "What makes AI promotional video ads effective for business?",
      answer: "AI video commercials capture viewer attention within the first 3 seconds with dynamic transitions, realistic product animations, and studio-grade voiceovers, generating 3x to 5x higher engagement and lower CPM on Meta Reels and TikTok."
    },
    {
      question: "Can you handle both Paid Advertising and Lead Generation Data Entry?",
      answer: "Yes! From designing the ad campaign and Meta Instant Lead Form to managing the inbound inquiries and entering verified client data into Excel/Google Sheets or your CRM, I deliver a complete end-to-end service."
    },
    {
      question: "How fast can we launch my marketing campaigns?",
      answer: "Marketplace listings can go live within 24 hours. Full-funnel Meta Ads and Google Ads campaigns typically launch within 48 to 72 hours after audience persona mapping and creative verification."
    }
  ]
};

export const PORTFOLIO_DATA = SHAMSUN_DATA;
