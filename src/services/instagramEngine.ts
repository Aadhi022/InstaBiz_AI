export interface InstagramProfile {
  username: string;
  fullName: string;
  bio: string;
  avatarUrl: string;
  category: string;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  contactInfo: {
    email: string;
    phone: string;
    location: string;
  };
  businessType: 'B2B' | 'B2C' | 'Hybrid';
  businessDescription: string;
  detectedServices: string[];
  contentThemes: { theme: string; percentage: number }[];
  targetAudience: { group: string; percentage: number }[];
  confidenceScore: number;
  biScore: number;
  leadInterest: 'Low' | 'Medium' | 'High';
  recommendedAction: string;
  aiRecommendations: string[];
  analysisExplanation: {
    category: string;
    services: string;
    themes: string;
    audience: string;
    confidence: string;
    leadInterest: string;
  };
  analyzedAt: string;
}

// 1. Pre-configured high-fidelity demo profiles
export const DEMO_PROFILES: Record<string, InstagramProfile> = {
  boostmedia: {
    username: 'boostmedia',
    fullName: 'BoostMedia Agency',
    bio: 'We scale brands. 📈 | Social Media & Performance Marketing | Free consultation in link below 👇',
    avatarUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150&auto=format&fit=crop&q=80',
    category: 'Digital Marketing Agency',
    followersCount: 24500,
    followingCount: 820,
    postsCount: 342,
    contactInfo: {
      email: 'hello@boostmedia.com',
      phone: '+1 (555) 019-2834',
      location: 'New York, NY',
    },
    businessType: 'B2B',
    businessDescription: 'A full-service creative agency helping startups and SMBs scale their online presence through data-driven campaigns and brand strategy.',
    detectedServices: ['SEO Optimization', 'Social Media Management', 'Paid Performance Ads', 'Brand Strategy', 'Content Creation'],
    contentThemes: [
      { theme: 'Marketing Education & Tips', percentage: 40 },
      { theme: 'Client Case Studies & ROI', percentage: 25 },
      { theme: 'Agency Life & BTS', percentage: 20 },
      { theme: 'Industry News & Trends', percentage: 15 },
    ],
    targetAudience: [
      { group: 'Small Business Owners', percentage: 45 },
      { group: 'Startup Founders', percentage: 35 },
      { group: 'E-commerce Directors', percentage: 20 },
    ],
    confidenceScore: 94,
    biScore: 88,
    leadInterest: 'High',
    recommendedAction: 'High-priority outbound reach. Offer a free short-form video content audit.',
    aiRecommendations: [
      'Implement video case studies on Reels to showcase client ROI directly.',
      'Optimize link-in-bio to direct traffic to a dedicated lead capture page instead of a generic website homepage.',
      'Increase posting frequency of client testimonials to build stronger social proof.',
      'Launch a bi-weekly marketing tips carousel series to boost engagement and saves.'
    ],
    analysisExplanation: {
      category: 'Identified as Digital Marketing Agency based on bio descriptors ("Performance Marketing") and clear service offerings in content.',
      services: 'Extracted from services highlighted in bio and frequent educational carousels explaining marketing audits and ad campaigns.',
      themes: 'Determined from post captions featuring ROI stats, marketing guide carousels, and employee spotlights.',
      audience: 'Inferred from target hashtags (#smbmarketing, #founders) and addressable pain points discussed in educational posts.',
      confidence: 'High (94%) due to explicit business declarations, structured contact buttons, and consistent B2B content themes.',
      leadInterest: 'High interest selected. Active link-in-bio, distinct contact email, and clear B2B client onboarding funnel detected.'
    },
    analyzedAt: new Date().toISOString()
  },
  coffeecult: {
    username: 'coffeecult',
    fullName: 'Coffee Cult Roasters',
    bio: 'Sustainably sourced. Expertly roasted. ☕ | Free shipping on orders over $50 | Shop our new single-origin line! 👇',
    avatarUrl: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=150&auto=format&fit=crop&q=80',
    category: 'Artisanal Coffee Roastery',
    followersCount: 58200,
    followingCount: 450,
    postsCount: 712,
    contactInfo: {
      email: 'info@coffeecult.com',
      phone: '+1 (555) 014-9988',
      location: 'Seattle, WA',
    },
    businessType: 'B2C',
    businessDescription: 'Premium small-batch coffee roasters sourcing organic beans directly from ethical farms worldwide, selling coffee bags and subscription boxes.',
    detectedServices: ['DTC Coffee Subscriptions', 'Wholesale Bean Supply', 'Brewing Equipment & Merch', 'Barista Training Classes'],
    contentThemes: [
      { theme: 'Product Showcases & Aesthetics', percentage: 45 },
      { theme: 'Brewing Guides & Tutorials', percentage: 25 },
      { theme: 'Sourcing & Ethical Farm Stories', percentage: 15 },
      { theme: 'Customer Reposts & Community', percentage: 15 },
    ],
    targetAudience: [
      { group: 'Home Coffee Brewers', percentage: 50 },
      { group: 'Specialty Coffee Aficionados', percentage: 30 },
      { group: 'Local Cafe Owners (Wholesale)', percentage: 20 },
    ],
    confidenceScore: 91,
    biScore: 76,
    leadInterest: 'Medium',
    recommendedAction: 'Engage via comments/DMs to propose a micro-influencer product gifting/seeding campaign.',
    aiRecommendations: [
      'Launch a user-generated content (UGC) campaign incentivizing home brewers to share their morning setup.',
      'Leverage Instagram Shopping features for seamless direct checkout of beans and apparel.',
      'Partner with productivity and remote-work micro-influencers for lifestyle integrations.',
      'Run interactive poll stories requesting input on the next single-origin origin source.'
    ],
    analysisExplanation: {
      category: 'Classified as Specialty Coffee Roastery based on bio emoji (☕) and farm sourcing highlights in captions.',
      services: 'Extracted from link-in-bio subscription checkout page and references to wholesale inquiry forms.',
      themes: 'Derived from high-aesthetic slow-mo pour videos, latte art tutorials, and farm origin pictures.',
      audience: 'Inferred from retail consumers focusing on home brewing, with minor indicators for commercial B2B wholesale buyers.',
      confidence: '91% confidence based on verified shop integration and highly consistent visual styling.',
      leadInterest: 'Medium lead interest. Strongly established consumer brand, but potential room to grow wholesale B2B leads or custom labelling.'
    },
    analyzedAt: new Date().toISOString()
  },
  pulsefit: {
    username: 'pulsefit',
    fullName: 'Pulse Fitness Studio',
    bio: 'Find your pulse. ⚡ | Group HIIT & Personal Training | Book your first class for FREE! 👇',
    avatarUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=150&auto=format&fit=crop&q=80',
    category: 'Boutique Fitness Studio',
    followersCount: 12400,
    followingCount: 310,
    postsCount: 215,
    contactInfo: {
      email: 'contact@pulsefit.com',
      phone: '+1 (555) 012-7744',
      location: 'Austin, TX',
    },
    businessType: 'B2C',
    businessDescription: 'High-intensity interval training studio focused on local community, athletic progress, and personalized group coaching.',
    detectedServices: ['Group HIIT Classes', 'Personal Training Sessions', 'Nutritional Coaching', 'Corporate Wellness Packages'],
    contentThemes: [
      { theme: 'Workout Tips & Exercises', percentage: 35 },
      { theme: 'Member Success & Transformations', percentage: 30 },
      { theme: 'Trainer Showcases & Energy', percentage: 20 },
      { theme: 'Studio News & Class Schedules', percentage: 15 },
    ],
    targetAudience: [
      { group: 'Local Fitness Enthusiasts', percentage: 60 },
      { group: 'Busy Professionals (HIIT)', percentage: 25 },
      { group: 'Nutritional Consulting Clients', percentage: 15 },
    ],
    confidenceScore: 89,
    biScore: 82,
    leadInterest: 'High',
    recommendedAction: 'Outbound outreach for local corporate fitness partnership or co-marketing campaigns.',
    aiRecommendations: [
      'Increase the use of high-energy Instagram Reels to showcase actual group class environments.',
      'Incorporate local geotags and neighborhood hashtags to improve discovery among local residents.',
      'Pin a post outlining the "First Class Free" booking process to reduce friction for new leads.',
      'Post weekly schedules on Sunday stories with direct swipe-up or link stickers to class bookings.'
    ],
    analysisExplanation: {
      category: 'Identified as Boutique Fitness Studio due to group HIIT and personal training declarations in bio.',
      services: 'Mapped from mentions of personal training packages, meal plan coaching, and class passes.',
      themes: 'Derived from exercise demo reels, client before-and-after pictures, and trainer-led motivation videos.',
      audience: 'Inferred from local geo-tags and workout level options (beginner to advanced) presented in reels.',
      confidence: '89% based on local address indicators, active booking links, and trainer accounts tags.',
      leadInterest: 'High interest. Strong local focus with low-friction introductory offer (First Class Free) ripe for targeted outreach.'
    },
    analyzedAt: new Date().toISOString()
  }
};

// 2. Dynamic profile generator engine
export function generateProfileFromUsername(usernameClean: string): InstagramProfile {
  const username = usernameClean.replace(/[^a-zA-Z0-9_.]/g, '').toLowerCase();
  
  // Custom hash generator for seed numbers
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  const getRand = (min: number, max: number, offset = 0) => {
    const val = Math.abs(Math.sin(hash + offset));
    return Math.floor(val * (max - min + 1)) + min;
  };

  // Capitalize name helper
  const displayName = username
    .split(/[._]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  // Determine industry archetype based on username keywords
  let category = 'Boutique Business';
  let businessType: 'B2B' | 'B2C' | 'Hybrid' = 'B2C';
  let bio = `Elevating the standard. ✨ | Direct link below | Contact us for inquiries 👇`;
  let businessDescription = `${displayName} is a modern boutique business focused on quality products and customer satisfaction.`;
  let detectedServices = ['Consulting Services', 'Custom Orders', 'Online Support'];
  let contentThemes = [
    { theme: 'Product & Service Highlights', percentage: 40 },
    { theme: 'Customer Testimonials', percentage: 30 },
    { theme: 'Behind-the-Scenes Insights', percentage: 30 },
  ];
  let targetAudience = [
    { group: 'Modern Consumers', percentage: 60 },
    { group: 'Niche Enthusiasts', percentage: 40 },
  ];
  let aiRecommendations = [
    'Expand video content (Reels/Stories) showing the human side of the brand.',
    'Add an FAQ highlight bubble to answer common customer inquiries instantly.',
    'Clarify the main call-to-action (CTA) in the bio with a direct discount or booking link.'
  ];
  let analysisExplanation = {
    category: 'Profile category determined from username structure and general branding cues.',
    services: 'Extracted based on typical services offered by companies with matching keyword profiles.',
    themes: 'Identified through typical branding and lifestyle content indicators for this business tier.',
    audience: 'Inferred from consumer demographic trends aligned with the detected business type.',
    confidence: 'Moderate based on simulated analysis of username string and public bio metrics.',
    leadInterest: 'Determined based on profile optimization indicators.'
  };

  // Archetypes
  const matches = (keywords: string[]) => keywords.some(k => username.includes(k));

  if (matches(['fit', 'gym', 'sport', 'crossfit', 'active', 'coach', 'trainer', 'run', 'yoga', 'wellness', 'physio', 'muscle', 'athletic'])) {
    category = 'Fitness & Wellness Brand';
    businessType = 'B2C';
    bio = `Transform your body, mind, & lifestyle. 🏋️‍♂️ | Personal Training & Group Coaching | Start your trial! 👇`;
    businessDescription = `${displayName} is an active fitness and wellness brand offering training, workout instruction, and coaching services.`;
    detectedServices = ['1-on-1 Fitness Coaching', 'Group Training Programs', 'Nutrition & Meal Guides', 'Virtual Classes'];
    contentThemes = [
      { theme: 'Workout Tips & Exercises', percentage: 50 },
      { theme: 'Client Transformations & Stories', percentage: 30 },
      { theme: 'Nutrition Advice', percentage: 20 },
    ];
    targetAudience = [
      { group: 'Fitness Enthusiasts', percentage: 70 },
      { group: 'Beginners seeking guidance', percentage: 30 },
    ];
    aiRecommendations = [
      'Incorporate motivational Reels showing clients performing exercises with proper form.',
      'Add a client transformation highlight folder on the profile to build credibility.',
      'Pin a post detailing training packages and rates.'
    ];
    analysisExplanation.category = 'Classified as Fitness & Wellness Brand due to strong fitness-related keyword indicators in the username.';
    analysisExplanation.services = 'Services extracted based on physical coaching paradigms and online fitness consults.';
  } else if (matches(['cafe', 'coffee', 'bake', 'food', 'restaurant', 'sweet', 'roaster', 'brew', 'eats', 'kitchen', 'bites', 'bar', 'dine'])) {
    category = 'Food & Beverage Brand';
    businessType = 'B2C';
    bio = `Handcrafted deliciousness. 🥐☕ | Locally owned and operated | View our menu and order online below! 👇`;
    businessDescription = `${displayName} is a boutique culinary business offering premium dishes, coffee, or bakery items to the local community.`;
    detectedServices = ['Dine-In & Takeout', 'Catering Services', 'Merchandise & Coffee Bags', 'Special Event Hosting'];
    contentThemes = [
      { theme: 'Mouth-watering Product Photos', percentage: 60 },
      { theme: 'Behind-The-Scenes Kitchen/Cafe', percentage: 25 },
      { theme: 'Special Events & Promos', percentage: 15 },
    ];
    targetAudience = [
      { group: 'Local Foodies & Coffee Lovers', percentage: 75 },
      { group: 'Event Coordinators', percentage: 25 },
    ];
    aiRecommendations = [
      'Activate Instagram Direct Ordering or link directly to a third-party delivery service (e.g. Toast, UberEats).',
      'Leverage local geo-tags on all posts and use localized hashtags (e.g. #AustinEats) to draw local foot traffic.',
      'Use high-quality video formats to show steam rising off hot plates or coffee pours.'
    ];
    analysisExplanation.category = 'Identified as Food & Beverage brand based on culinary/beverage keyword signals.';
    analysisExplanation.services = 'Services assumed from retail F&B operations, focusing on physical/online ordering mix.';
  } else if (matches(['agency', 'market', 'creative', 'consult', 'design', 'media', 'digital', 'seo', 'studio', 'tech', 'soft', 'ai', 'code', 'app', 'web', 'dev', 'cloud', 'systems', 'solutions'])) {
    category = matches(['tech', 'soft', 'ai', 'code', 'app', 'web', 'dev', 'cloud']) ? 'Tech SaaS & Development' : 'B2B Creative Services';
    businessType = matches(['tech', 'soft', 'ai', 'code', 'app', 'web', 'dev', 'cloud']) ? 'Hybrid' : 'B2B';
    bio = `We build the future. 🚀 | Tech Solutions, Design & Consulting | Book your discovery call today! 👇`;
    businessDescription = `${displayName} provides professional tech, design, or marketing solutions to businesses looking to streamline operations and scale.`;
    detectedServices = ['Web & App Development', 'B2B Consulting', 'UX/UI & Brand Design', 'Software Integration'];
    contentThemes = [
      { theme: 'Educational Technology Guides', percentage: 40 },
      { theme: 'Case Studies & Client ROI', percentage: 35 },
      { theme: 'Tech Insights & Industry Trends', percentage: 25 },
    ];
    targetAudience = [
      { group: 'Startup Founders & Executives', percentage: 55 },
      { group: 'Product Managers', percentage: 25 },
      { group: 'Tech Enthusiasts', percentage: 20 },
    ];
    aiRecommendations = [
      'Add a dynamic link-in-bio scheduling widget (e.g., Calendly) for easy B2B consultation bookings.',
      'Create visual slides explaining complex technical features in simple, high-level terms.',
      'Utilize LinkedIn cross-promotion to draw high-intent professional traffic.'
    ];
    analysisExplanation.category = 'Detected as professional services / technology provider from digital keywords in the username.';
    analysisExplanation.services = 'Services calculated from software development, marketing agency, or SaaS standard offerings.';
  } else if (matches(['shop', 'store', 'wear', 'boutique', 'brand', 'apparel', 'cloth', 'style', 'vintage', 'luxury', 'retail'])) {
    category = 'E-commerce & Retail Brand';
    businessType = 'B2C';
    bio = `Curated style for the modern trendsetter. 🛍️ | Worldwide shipping | Shop the collection online now 👇`;
    businessDescription = `${displayName} is an e-commerce brand curating high-quality apparel, garments, or accessories for a style-conscious consumer base.`;
    detectedServices = ['Online Retail Storefront', 'Worldwide Delivery', 'Return & Exchange Policy', 'Custom Styling Consultation'];
    contentThemes = [
      { theme: 'Aesthetic Product Reels & Fits', percentage: 50 },
      { theme: 'New Collection & Product Launches', percentage: 30 },
      { theme: 'Customer Style Shares (UGC)', percentage: 20 },
    ];
    targetAudience = [
      { group: 'Fashion-Forward Shoppers', percentage: 65 },
      { group: 'Gift Buyers', percentage: 35 },
    ];
    aiRecommendations = [
      'Set up Instagram Shopping catalogue tags directly on feed photos to enable frictionless purchases.',
      'Utilize micro-influencer styling videos to show how items fit on various body types.',
      'Create high-converting countdowns on stories for new arrivals or flash sales.'
    ];
    analysisExplanation.category = 'Categorized as E-commerce & Retail due to apparel/shop keywords present in the handle.';
    analysisExplanation.services = 'Services mapped from typical e-commerce operations, shipping, and shopping collections.';
  }

  // General random metrics generated by hash values
  const followersCount = getRand(1200, 250000, 10);
  const followingCount = getRand(100, 1500, 20);
  const postsCount = getRand(45, 850, 30);
  const confidenceScore = getRand(82, 98, 40);
  const biScore = getRand(60, 95, 50);

  const interestVal = getRand(1, 3, 60);
  const leadInterest: 'Low' | 'Medium' | 'High' = interestVal === 3 ? 'High' : (interestVal === 2 ? 'Medium' : 'Low');

  const actionMap = {
    High: 'High-priority outbound reach. Propose a collaborative growth strategy audit.',
    Medium: 'Send DM introducing our services or follow for warm nurturing.',
    Low: 'Monitor profile updates and check back after next posting milestone.'
  };
  const recommendedAction = actionMap[leadInterest];

  const email = `${username}@gmail.com`;
  const phone = `+1 (555) 01${getRand(10, 99, 70)}-${getRand(1000, 9999, 80)}`;
  const cities = ['Los Angeles, CA', 'Chicago, IL', 'San Francisco, CA', 'Miami, FL', 'Dallas, TX', 'Boston, MA'];
  const location = cities[getRand(0, cities.length - 1, 90)];

  // Fill in contact info and explainers
  const contactInfo = { email, phone, location };
  analysisExplanation.confidence = `${confidenceScore}% based on analysis consistency, username clarity, and bio completeness.`;
  analysisExplanation.leadInterest = `Lead Interest is set to ${leadInterest} based on profile engagement ratios, target audience alignment, and CTA density.`;

  return {
    username,
    fullName: displayName,
    bio,
    avatarUrl: `https://images.unsplash.com/photo-${getRand(1500000000000, 1600000000000, 100)}?w=150&auto=format&fit=crop&q=80`,
    category,
    followersCount,
    followingCount,
    postsCount,
    contactInfo,
    businessType,
    businessDescription,
    detectedServices,
    contentThemes,
    targetAudience,
    confidenceScore,
    biScore,
    leadInterest,
    recommendedAction,
    aiRecommendations,
    analysisExplanation,
    analyzedAt: new Date().toISOString()
  };
}

// 3. Wrapper simulation function
export async function analyzeProfile(inputUrlOrUsername: string, onProgress: (step: number) => void): Promise<InstagramProfile> {
  // Extract username from URL if necessary
  let username = inputUrlOrUsername.trim();
  if (username.includes('instagram.com/')) {
    const parts = username.split('instagram.com/');
    if (parts[1]) {
      username = parts[1].split('/')[0].split('?')[0];
    }
  }
  username = username.replace(/@/g, '').trim();

  // Progress Pipeline Simulation (5 steps)
  // Step 1: Validating URL
  onProgress(1);
  await new Promise(resolve => setTimeout(resolve, 800));

  // Step 2: Extracting public data
  onProgress(2);
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Step 3: Processing content
  onProgress(3);
  await new Promise(resolve => setTimeout(resolve, 700));

  // Step 4: AI Analysis
  onProgress(4);
  await new Promise(resolve => setTimeout(resolve, 900));

  // Step 5: Generating insights
  onProgress(5);
  await new Promise(resolve => setTimeout(resolve, 600));

  // Return standard demo profile or dynamically generate
  const demoKey = username.toLowerCase();
  if (DEMO_PROFILES[demoKey]) {
    return {
      ...DEMO_PROFILES[demoKey],
      analyzedAt: new Date().toISOString()
    };
  }

  return generateProfileFromUsername(username);
}
