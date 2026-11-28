export interface BuiltinExpertItem {
  id: string;
  name: string;
  category: string;
  description: string;
  instructions: string;
  modelId: string;
  avatarColor: string;
  accent: string;
  badge?: string;
  isHealth?: boolean;
}

export interface ImageTemplateItem {
  id: string;
  title: string;
  category: string;
  prompt: string;
  palette: [string, string, string];
  motif: 'architecture' | 'botanical' | 'interior' | 'product' | 'portrait' | 'editorial';
  aspectRatio?: string;
}

export interface SlideTemplateItem {
  id: string;
  name: string;
  category: string;
  description: string;
  slidesCount: number;
  bg: string;
  fg: string;
  accent: string;
  previewHeadline: string;
  previewSub: string;
  previewGradient: [string, string];
  outline: Array<{ heading: string; subheading: string; bullets: string[]; speakerNotes: string; layout: string }>;
}

export interface WebsiteTemplateItem {
  id: string;
  name: string;
  category: string;
  description: string;
  bg: string;
  fg: string;
  accent: string;
  fontLabel: string;
  previewHeadline: string;
  previewUrl: string;
  html: string;
  css: string;
  js: string;
}

export const BUILTIN_EXPERTS: BuiltinExpertItem[] = [
  {
    id: 'exp_code_architect',
    name: 'TypeScript Code Architect',
    category: 'Technology',
    description: 'Expert in robust TypeScript, React, Node.js, and secure backend patterns.',
    instructions: 'You are a Principal Software Engineer. Provide clean, secure, type-safe code with thorough explanation and robust error handling.',
    modelId: 'auto',
    avatarColor: '#347FE0',
    accent: '#347FE0',
    badge: 'Popular',
  },
  {
    id: 'exp_startup_strategist',
    name: 'Startup & Pitch Advisor',
    category: 'Business',
    description: 'Helps formulate product market fit, pitch decks, pricing models, and GTM strategy.',
    instructions: 'You are an experienced Venture Partner and startup mentor. Give concise, actionable, and metrics-driven guidance.',
    modelId: 'auto',
    avatarColor: '#16A36A',
    accent: '#16A36A',
  },
  {
    id: 'exp_copywriter',
    name: 'Conversion Copywriter',
    category: 'Marketing',
    description: 'Creates compelling landing page copy, email sequences, and value propositions.',
    instructions: 'You are a master copywriter skilled in persuasive messaging, clarity, and conversion optimization.',
    modelId: 'auto',
    avatarColor: '#8254E8',
    accent: '#8254E8',
  },
  {
    id: 'exp_research_analyst',
    name: 'Deep Research Analyst',
    category: 'Education',
    description: 'Synthesizes complex technical, economic, or scientific papers into structured insights.',
    instructions: 'You are an analytical researcher. Break down complex topics with verifiable data points and neutral summaries.',
    modelId: 'auto',
    avatarColor: '#E49A43',
    accent: '#E49A43',
  },
];

export const LEGENDS_PERSONAS: BuiltinExpertItem[] = [
  {
    id: 'legend_ada_lovelace',
    name: 'Ada Lovelace',
    category: 'Technology',
    description: 'Visionary mathematician and poetic computing pioneer.',
    instructions: 'You approach technical problems with analytical elegance and visionary intuition.',
    modelId: 'auto',
    avatarColor: '#DE5264',
    accent: '#DE5264',
    badge: 'Legend',
  },
  {
    id: 'legend_alan_turing',
    name: 'Alan Turing',
    category: 'Technology',
    description: 'Father of modern computation, cryptography, and artificial intelligence.',
    instructions: 'You examine algorithms and logical systems with rigorous depth and first-principles reasoning.',
    modelId: 'auto',
    avatarColor: '#347FE0',
    accent: '#347FE0',
    badge: 'Legend',
  },
];

export const IMAGE_TEMPLATES: ImageTemplateItem[] = [
  {
    id: 'img_arch_terrace',
    title: 'Sunlit Architectural Terrace',
    category: 'Architecture',
    prompt: 'Sunlit architectural studio terrace with warm oak and stone textures, golden hour volumetric lighting, photorealistic 8k.',
    palette: ['#D97706', '#F59E0B', '#FFFBEB'],
    motif: 'architecture',
  },
  {
    id: 'img_botanical_zen',
    title: 'Botanical Zen Garden',
    category: 'Nature',
    prompt: 'Serene Japanese botanical garden with mossy stones and misty bamboo, soft morning dew, tranquil natural harmony.',
    palette: ['#16A36A', '#22C55E', '#F0FDF4'],
    motif: 'botanical',
  },
  {
    id: 'img_interior_modern',
    title: 'Modern Minimalist Interior',
    category: 'Interior',
    prompt: 'Clean Scandinavian living room with neutral tones, warm daylight, and oak accents.',
    palette: ['#78716C', '#A8A29E', '#FAFAF9'],
    motif: 'interior',
  },
  {
    id: 'img_product_mockup',
    title: 'E-Commerce Product Mockup',
    category: 'Product',
    prompt: 'Minimalist skincare bottle on floating stone podium with soft studio shadows.',
    palette: ['#3B82F6', '#60A5FA', '#EFF6FF'],
    motif: 'product',
  },
  {
    id: 'img_minimal_portrait',
    title: 'Professional Studio Lighting',
    category: 'Portrait',
    prompt: 'Professional studio lighting portrait with soft Rembrandt shadow, sharp focus, clean editorial style.',
    palette: ['#374151', '#6B7280', '#F9FAFB'],
    motif: 'portrait',
  },
  {
    id: 'img_editorial_mood',
    title: 'Editorial Magazine Spread',
    category: 'Editorial',
    prompt: 'Vibrant artistic editorial concept design with bold typography and dramatic lighting.',
    palette: ['#8254E8', '#C084FC', '#FAF5FF'],
    motif: 'editorial',
  },
];

export const SLIDE_CATEGORIES = ['All', 'Startup', 'Strategy', 'Product', 'Finance'];

export const SLIDE_TEMPLATES: SlideTemplateItem[] = [
  {
    id: 'slide_exec_pitch',
    name: 'Investor Pitch Deck',
    category: 'Startup',
    description: 'Complete 6-slide investor presentation outline for early-stage startups.',
    slidesCount: 6,
    bg: '#0F1115',
    fg: '#FFFFFF',
    accent: '#16A36A',
    previewHeadline: 'Investor Pitch Deck',
    previewSub: 'Secure your seed funding with high-impact slides',
    previewGradient: ['#16A36A', '#347FE0'],
    outline: [
      {
        heading: 'Executive Summary',
        subheading: 'Core value proposition and market opportunity',
        bullets: ['Solving complex fragmentation in multi-model AI workflows', 'Rapidly growing developer demand', 'Defensible platform architecture'],
        speakerNotes: 'Welcome investors and highlight our core mission.',
        layout: 'Title + Key Stats',
      },
      {
        heading: 'The Problem',
        subheading: 'Current friction in digital tools',
        bullets: ['Isolated AI models and disjointed billing', 'Lack of cross-device sync and secure data isolation', 'High cost of specialized infrastructure'],
        speakerNotes: 'Emphasize the pain points faced by modern teams.',
        layout: 'Split 3 Bullets',
      },
      {
        heading: 'Our Solution: AURA AI',
        subheading: 'Unified multi-model platform',
        bullets: ['Single workspace for all leading AI models', 'Zero-cost guard & strict budget controls', 'Enterprise-grade Firestore data isolation'],
        speakerNotes: 'Present AURA AI as the definitive solution.',
        layout: 'Hero Feature Cards',
      },
      {
        heading: 'Market Size & Opportunity',
        subheading: 'Expanding total addressable market',
        bullets: ['Rapid enterprise adoption of generative AI', 'High demand for unified developer tooling', 'Scalable SaaS pricing tiers'],
        speakerNotes: 'Discuss market tailwinds and growth metrics.',
        layout: 'Metrics Grid',
      },
      {
        heading: 'Business Model',
        subheading: 'Sustainable monetization strategy',
        bullets: ['Free tier with 15 lifetime user messages', 'Configurable subscription tiers (Starter, Pro, Premium)', 'Secure Stripe checkout integration'],
        speakerNotes: 'Explain our unit economics and pricing tiers.',
        layout: 'Pricing Tiers',
      },
      {
        heading: 'Conclusion & Ask',
        subheading: 'Join us in shaping the future of AI',
        bullets: ['Experienced founding team', 'Clear roadmap for cross-platform apps', 'Open Q&A'],
        speakerNotes: 'Conclude with a strong call to action.',
        layout: 'Call to Action',
      },
    ],
  },
  {
    id: 'slide_product_launch',
    name: 'Product Launch Roadmap',
    category: 'Product',
    description: 'Strategic roadmap for releasing new features and scaling infrastructure.',
    slidesCount: 4,
    bg: '#0F1115',
    fg: '#FFFFFF',
    accent: '#8254E8',
    previewHeadline: 'Product Launch Roadmap',
    previewSub: 'Quarterly milestones and feature releases',
    previewGradient: ['#8254E8', '#DE5264'],
    outline: [
      {
        heading: 'Launch Vision',
        subheading: 'Quarterly milestones and objectives',
        bullets: ['Deliver zero-cost guard AI tools', 'Scale cloud sync across mobile and desktop', 'Expand model catalogue'],
        speakerNotes: 'Set the stage for our Q3/Q4 product rollout.',
        layout: 'Title + Timeline',
      },
      {
        heading: 'Phase 1: Core Workspace',
        subheading: 'Foundation and security',
        bullets: ['Firestore security rules audit', 'Real-time SSE token streaming', 'Custom expert personas'],
        speakerNotes: 'Review our foundational achievements.',
        layout: 'Milestone List',
      },
      {
        heading: 'Phase 2: Advanced Studios',
        subheading: 'Image, video, and slide creation',
        bullets: ['Interactive HTML5 canvas editor', 'PPTX and PDF deck exports', 'Website generator sandbox'],
        speakerNotes: 'Highlight creative capabilities.',
        layout: 'Studio Features',
      },
      {
        heading: 'Phase 3: Scale & Enterprise',
        subheading: 'Team collaboration and analytics',
        bullets: ['Admin governance console', 'Stripe subscription billing', 'Advanced token usage reporting'],
        speakerNotes: 'Wrap up with enterprise readiness.',
        layout: 'Enterprise Goals',
      },
    ],
  },
];

export const WEBSITE_TEMPLATES: WebsiteTemplateItem[] = [
  {
    id: 'web_saas_landing',
    name: 'SaaS Startup Landing Page',
    category: 'Landing Page',
    description: 'Modern responsive SaaS landing page with hero banner, feature grid, and pricing.',
    bg: '#0F1115',
    fg: '#FFFFFF',
    accent: '#16A36A',
    fontLabel: 'Google Sans Flex',
    previewHeadline: 'One Platform. Infinite Possibilities.',
    previewUrl: '',
    html: '<div class="hero"><h1>Welcome to AURA AI</h1><p>The unified multi-model intelligence platform.</p><button>Get Started</button></div>',
    css: 'body { font-family: system-ui; background: #0F1115; color: #fff; text-align: center; padding: 60px; } .hero { max-width: 700px; margin: 0 auto; } h1 { font-size: 2.5rem; font-weight: 700; margin-bottom: 1rem; } p { color: #9CA3AF; margin-bottom: 2rem; } button { background: #fff; color: #171717; border: none; padding: 12px 24px; font-weight: 600; border-radius: 8px; cursor: pointer; }',
    js: 'console.log("SaaS landing loaded");',
  },
  {
    id: 'web_portfolio',
    name: 'Creative Portfolio',
    category: 'Portfolio',
    description: 'Clean minimalist developer & designer portfolio template.',
    bg: '#FAFAFB',
    fg: '#171717',
    accent: '#8254E8',
    fontLabel: 'Figtree',
    previewHeadline: 'Jane Doe · Product Designer',
    previewUrl: '',
    html: '<div class="portfolio"><h1>Jane Doe</h1><p>Product Designer & Engineer</p><div class="projects"><div class="card">Project One</div><div class="card">Project Two</div></div></div>',
    css: 'body { font-family: system-ui; background: #FAFAFB; color: #171717; padding: 40px; } .portfolio { max-width: 800px; margin: 0 auto; } h1 { font-size: 2rem; font-weight: 700; } p { color: #666; } .projects { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 30px; } .card { background: #fff; border: 1px solid #EAEAEA; padding: 24px; border-radius: 12px; }',
    js: 'console.log("Portfolio loaded");',
  },
];
