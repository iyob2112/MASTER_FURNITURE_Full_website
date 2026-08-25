import { Category, Product, ProjectShowcase, TeamMember, Certification, FAQItem, NewsArticle } from '@/types';

export const CATEGORIES: { name: Category; count: number; description: string }[] = [
  { name: 'All', count: 24, description: 'Complete Master Furniture Atelier Collection' },
  { name: 'Reception Desks', count: 3, description: 'First-impression luxury reception counters with LED ambient halo lighting' },
  { name: 'Standard Office Tables', count: 2, description: 'Ergonomic precision desks with integrated wire management' },
  { name: 'Standard Office Shelves', count: 2, description: 'Modular architectural shelving systems & filing units' },
  { name: 'Standard Workstations', count: 3, description: 'Multi-person collaborative open-plan workstation pods' },
  { name: 'Standard Managerial Tables', count: 2, description: 'Mid-management executive desks with privacy modesty panels' },
  { name: 'Executive Managerial Tables', count: 2, description: 'Presidential Walnut & Italian Marble executive suites' },
  { name: 'Executive Shelves', count: 2, description: 'Full-wall executive trophy credenzas & leather bookcase suites' },
  { name: 'Meeting Tables', count: 2, description: 'Medium 6-8 person collaboration & boardroom tables' },
  { name: 'Executive Conference Tables', count: 2, description: 'Grand 12-24 person conference tables with power pop-ups' },
  { name: 'Podiums', count: 1, description: 'Lecterns & presentation podiums in solid walnut & brass' },
  { name: 'Coffee Tables', count: 2, description: 'Lounge coffee tables & executive waiting area centerpiece tables' },
  { name: 'Office Chairs', count: 3, description: 'High-back ergonomic leather executive chairs' },
  { name: 'Office Sofas', count: 2, description: 'Executive waiting room Chesterfield & contemporary sectionals' },
];

export const PRODUCTS: Product[] = [
  // 1. RECEPTION DESKS
  {
    id: 'mf-rec-01',
    name: 'Aura Grand Marble Reception Counter',
    category: 'Reception Desks',
    subtitle: 'Calacatta Gold Marble Front with Warm Under-Glow LED',
    price: 8500,
    originalPrice: 9800,
    rating: 4.95,
    reviewsCount: 34,
    image: '/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg',
    gallery: [
      '/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg',
      '/images/mesterimage/photo_2_2026-08-25_17-40-51.jpg',
      '/images/mesterimage/photo_3_2026-08-25_17-40-51.jpg'
    ],
    tags: ['Bespoke Front', 'LED Under-Glow', 'Marble Front', 'Corporate Reception'],
    materials: ['Italian Calacatta Gold Marble', 'Appalachian Solid Walnut', 'Brushed Brass Inlays'],
    description: 'Designed to command immediate prestige upon entering your corporate headquarters. Features a seamless 30mm thick honed Italian marble fascia, dual reception receptionist working wells, and hidden cable management spine.',
    dimensions: 'W 320cm x D 110cm x H 115cm',
    weight: '380 kg',
    leadTime: 'Handcrafted & Shipped in 3 Weeks',
    colorSwatches: [
      { name: 'Calacatta Gold & Walnut', hex: '#D4AF37' },
      { name: 'Nero Marquina & Ebony', hex: '#1C1917' },
      { name: 'Carrara White & Oak', hex: '#E5E7EB' }
    ],
    inStock: true,
    featured: true,
    badge: 'Bestselling Reception'
  },
  {
    id: 'mf-rec-02',
    name: 'Vanguard Curved Veneer Reception Desk',
    category: 'Reception Desks',
    subtitle: 'Hand-Bent American Walnut Veneer with Brass Reveal',
    price: 6400,
    originalPrice: 7200,
    rating: 4.88,
    reviewsCount: 21,
    image: '/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg',
    tags: ['Curved Silhouette', 'Cable Management', 'Reception Desk'],
    materials: ['Kiln-Dried Walnut', 'Anodized Brass Accent', 'Corian Top'],
    description: 'Soft organic curves handcrafted from 12-layer cold-pressed walnut veneer. Includes lockable privacy drawers and integrated wireless desk charging pads.',
    dimensions: 'W 280cm x D 95cm x H 110cm',
    leadTime: 'Shipped in 2 Weeks',
    colorSwatches: [
      { name: 'Warm Walnut', hex: '#5C3A21' },
      { name: 'Charcoal Oak', hex: '#262626' }
    ],
    inStock: true
  },

  // 2. STANDARD OFFICE TABLES
  {
    id: 'mf-tab-01',
    name: 'Apex Precision Work Desk',
    category: 'Standard Office Tables',
    subtitle: 'Minimalist Steel Frame with Solid Oak Surface',
    price: 1850,
    originalPrice: 2200,
    rating: 4.82,
    reviewsCount: 45,
    image: '/images/mesterimage/photo_5_2026-08-25_17-40-51.jpg',
    tags: ['Ergonomic', 'Integrated Power', 'Solid Wood Desk'],
    materials: ['Appalachian White Oak', 'Matte Black Steel Frame'],
    description: 'Engineering excellence meets minimalist aesthetics. Clean shadow-line edge profile with pop-up USB-C PD power modules.',
    dimensions: 'W 180cm x D 80cm x H 75cm',
    leadTime: 'Ready for Immediate Dispatch',
    colorSwatches: [
      { name: 'Natural Oak', hex: '#D4B185' },
      { name: 'Smoked Walnut', hex: '#4A3525' }
    ],
    inStock: true
  },

  // 3. STANDARD OFFICE SHELVES
  {
    id: 'mf-shv-01',
    name: 'Matrix Modular Architectural Shelving',
    category: 'Standard Office Shelves',
    subtitle: 'Floor-to-Ceiling Steel & Walnut Display Unit',
    price: 3200,
    rating: 4.90,
    reviewsCount: 19,
    image: '/images/mesterimage/photo_6_2026-08-25_17-40-51.jpg',
    tags: ['Modular', 'Architectural Shelf', 'Filing Cabinet'],
    materials: ['Powder-Coated Steel', 'Solid Walnut Shelves'],
    description: 'Modular architectural shelving unit with soft-closing lower storage cabinets, open display bays, and acoustic felt back panels.',
    dimensions: 'W 240cm x D 42cm x H 220cm',
    leadTime: 'Shipped in 2 Weeks',
    colorSwatches: [
      { name: 'Walnut & Black Steel', hex: '#3B2F2F' },
      { name: 'Oak & White Steel', hex: '#E2D8CC' }
    ],
    inStock: true
  },

  // 4. STANDARD WORKSTATIONS
  {
    id: 'mf-wks-01',
    name: 'Synergy 4-Person Quad Workstation Cluster',
    category: 'Standard Workstations',
    subtitle: 'Acoustic Fabric Dividers & Integrated Wire Trays',
    price: 5400,
    originalPrice: 6100,
    rating: 4.93,
    reviewsCount: 28,
    image: '/images/mesterimage/photo_7_2026-08-25_17-40-51.jpg',
    tags: ['4-Person Pod', 'Acoustic Divider', 'Wire Spine'],
    materials: ['Melamine Oak', 'Recycled PET Acoustic Panels', 'Aluminum Beam Frame'],
    description: 'High-density collaborative workstation for 4 team members. Includes sound-dampening acoustic screens, dual monitor arm mounts, and clean under-desk wire gutters.',
    dimensions: 'W 320cm x D 160cm x H 110cm',
    leadTime: 'Shipped in 2 Weeks',
    colorSwatches: [
      { name: 'Nordic Oak & Slate Grey', hex: '#71717A' },
      { name: 'Walnut & Emerald Green', hex: '#047857' }
    ],
    inStock: true,
    badge: 'Popular Workstation'
  },

  // 5. STANDARD MANAGERIAL TABLES
  {
    id: 'mf-mng-01',
    name: 'Executive Managerial L-Desk',
    category: 'Standard Managerial Tables',
    subtitle: 'Leather Inlay Top with Lockable Pedestal Storage',
    price: 3800,
    rating: 4.87,
    reviewsCount: 17,
    image: '/images/mesterimage/photo_8_2026-08-25_17-40-51.jpg',
    tags: ['L-Shape Desk', 'Leather Top', 'Managerial Suite'],
    materials: ['Appalachian Walnut', 'Full-Grain Tuscan Leather Top', 'Brushed Aluminum Details'],
    description: 'Designed for operational managers requiring ample surface space and privacy. Features an integrated return with soft-close filing drawers.',
    dimensions: 'W 220cm x D 180cm x H 75cm',
    leadTime: 'Shipped in 2 Weeks',
    colorSwatches: [
      { name: 'Walnut & Black Leather', hex: '#27272A' },
      { name: 'Mahogany & Cognac Leather', hex: '#7C2D12' }
    ],
    inStock: true
  },

  // 6. EXECUTIVE MANAGERIAL TABLES
  {
    id: 'mf-exm-01',
    name: 'Sovereign Executive Presidential Desk',
    category: 'Executive Managerial Tables',
    subtitle: 'Hand-Carved Walnut with Gold Leaf Accent & Hide Inlay',
    price: 12500,
    originalPrice: 14000,
    rating: 4.99,
    reviewsCount: 52,
    image: '/images/mesterimage/photo_9_2026-08-25_17-40-51.jpg',
    tags: ['Presidential Suite', 'Gold Leaf Inlay', 'Executive Luxury'],
    materials: ['Solid American Walnut', 'Champagne Gold Leaf', 'Italian Top-Grain Leather'],
    description: 'The pinnacle of C-suite executive prestige. Hand-carved by master Italian artisans over 120 craft hours. Features hidden secret biometric lock compartments and integrated touch-sensor cable drop.',
    dimensions: 'W 280cm x D 120cm x H 77cm',
    leadTime: 'Handcrafted & Delivered in 4 Weeks',
    colorSwatches: [
      { name: 'Royal Walnut & Gold', hex: '#D4AF37' },
      { name: 'Obsidian Ebony & Platinum', hex: '#18181B' }
    ],
    inStock: true,
    featured: true,
    badge: 'C-Suite Masterpiece'
  },

  // 7. EXECUTIVE SHELVES
  {
    id: 'mf-exs-01',
    name: 'Imperium Executive Wall Credenza Suite',
    category: 'Executive Shelves',
    subtitle: 'Trophy Display Cabinet with Warm LED Accent & Bar Compartment',
    price: 7800,
    rating: 4.91,
    reviewsCount: 14,
    image: '/images/mesterimage/photo_10_2026-08-25_17-40-51.jpg',
    tags: ['Executive Wall', 'Integrated Bar', 'LED Glass Bay'],
    materials: ['American Walnut Veneer', 'Bronzed Tempered Glass', 'Italian Leather Backing'],
    description: 'A monumental executive wall cabinet combining glass display bays for awards, lockable humidor/bar section, and leather-wrapped doors.',
    dimensions: 'W 360cm x D 50cm x H 240cm',
    leadTime: 'Shipped in 3 Weeks',
    colorSwatches: [
      { name: 'Heritage Walnut', hex: '#451A03' },
      { name: 'Ebonized Ash', hex: '#09090B' }
    ],
    inStock: true
  },

  // 8. MEETING TABLES
  {
    id: 'mf-mtg-01',
    name: 'Atelier 8-Person Oval Meeting Table',
    category: 'Meeting Tables',
    subtitle: 'Solid Wood Oval Silhouette with Fluted Pedestal Bases',
    price: 4900,
    rating: 4.89,
    reviewsCount: 23,
    image: '/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg',
    tags: ['8-Person Table', 'Fluted Pedestal', 'Meeting Table'],
    materials: ['Appalachian White Oak', 'Satin Brass Base Ring'],
    description: 'Encourages fluid corporate discussion. Fluted solid timber twin pedestal bases conceal all network wiring and power conduits.',
    dimensions: 'W 260cm x D 130cm x H 75cm',
    leadTime: 'Shipped in 2 Weeks',
    colorSwatches: [
      { name: 'Satin Natural Oak', hex: '#E5D0AC' },
      { name: 'Charcoal Tinted Oak', hex: '#1C1917' }
    ],
    inStock: true
  },

  // 9. EXECUTIVE CONFERENCE TABLES
  {
    id: 'mf-cnf-01',
    name: 'Olympus 16-Person Boardroom Conference Table',
    category: 'Executive Conference Tables',
    subtitle: 'Marble-Inlaid Segmented Top with Motorized HDMI/Power Hubs',
    price: 18500,
    originalPrice: 21000,
    rating: 5.0,
    reviewsCount: 41,
    image: '/images/mesterimage/photo_12_2026-08-25_17-40-51.jpg',
    tags: ['16-Person Boardroom', 'Motorized Power Hubs', 'Marble Inlay'],
    materials: ['Quarter-Sawn American Walnut', 'Calacatta Gold Marble Center Strip', 'Champagne Brass Trim'],
    description: 'Designed for international boardrooms and state diplomacy rooms. Features motorized pop-up AV/HDMI touch consoles, micro-perforated acoustic underside, and seating capacity for 16 executives.',
    dimensions: 'W 540cm x D 160cm x H 75cm',
    leadTime: 'Custom Handcrafted in 4 Weeks',
    colorSwatches: [
      { name: 'Walnut & Calacatta Gold', hex: '#D4AF37' },
      { name: 'Smoked Oak & Nero Marquina', hex: '#27272A' }
    ],
    inStock: true,
    featured: true,
    badge: 'Boardroom Flagship'
  },

  // 10. PODIUMS
  {
    id: 'mf-pdm-01',
    name: 'Prestige Keynote Speaker Podium',
    category: 'Podiums',
    subtitle: 'Architectural Lectern with Microphones & Custom Emblem Plate',
    price: 2900,
    rating: 4.96,
    reviewsCount: 11,
    image: '/images/mesterimage/photo_13_2026-08-25_17-40-51.jpg',
    tags: ['Speaker Lectern', 'Gooseneck Mic Ready', 'Brass Emblem'],
    materials: ['Solid Walnut', 'Hand-Brushed Brass Faceplate', 'Leather Document Slope'],
    description: 'Crafted for keynote addresses and press briefings. Features an angled leather-wrapped reading desk, integrated cable passage, and custom corporate logo mounting plaque.',
    dimensions: 'W 75cm x D 60cm x H 122cm',
    leadTime: 'Shipped in 10 Days',
    colorSwatches: [
      { name: 'Executive Walnut', hex: '#582F0E' },
      { name: 'Matte Onyx Black', hex: '#09090B' }
    ],
    inStock: true
  },

  // 11. COFFEE TABLES
  {
    id: 'mf-cff-01',
    name: 'Nouveau Sculptural Marble Coffee Table',
    category: 'Coffee Tables',
    subtitle: 'Floating Organic Marble Top on Fluted Walnut Legs',
    price: 2150,
    rating: 4.86,
    reviewsCount: 30,
    image: '/images/mesterimage/photo_14_2026-08-25_17-40-51.jpg',
    tags: ['Marble Top', 'Sculptural Base', 'Lounge Centerpiece'],
    materials: ['Carrara White Marble', 'Solid American Walnut'],
    description: 'A striking focal piece for executive waiting suites and penthouse living rooms. Features a thick chamfered marble top resting on sculpted walnut pillars.',
    dimensions: 'W 140cm x D 80cm x H 38cm',
    leadTime: 'Ready for Immediate Dispatch',
    colorSwatches: [
      { name: 'Carrara & Walnut', hex: '#D4AF37' },
      { name: 'Nero Marquina & Black Oak', hex: '#18181B' }
    ],
    inStock: true
  },

  // 12. OFFICE CHAIRS
  {
    id: 'mf-chr-01',
    name: 'Presidential Ergonomic Executive Chair',
    category: 'Office Chairs',
    subtitle: 'Top-Grain Italian Leather with Pneumatic Synchro-Tilt',
    price: 2450,
    originalPrice: 2800,
    rating: 4.97,
    reviewsCount: 68,
    image: '/images/mesterimage/photo_15_2026-08-25_17-40-51.jpg',
    tags: ['Full Leather', 'Ergonomic Support', 'Executive Seating'],
    materials: ['100% Aniline Italian Hide', 'Polished Aluminum Chassis', 'Memory Foam Cushioning'],
    description: 'Designed for 12+ hour intense boardroom focus. Features 4D adjustable armrests, active lumbar feedback, and whisper-quiet chrome castors.',
    dimensions: 'W 68cm x D 65cm x H 125-135cm',
    leadTime: 'Ready for Immediate Dispatch',
    colorSwatches: [
      { name: 'Cognac Brown Leather', hex: '#9A3412' },
      { name: 'Obsidian Black Leather', hex: '#18181B' },
      { name: 'Classic Taupe Leather', hex: '#78716C' }
    ],
    inStock: true,
    featured: true,
    badge: 'VIP Ergonomic Choice'
  },

  // 13. OFFICE SOFAS
  {
    id: 'mf-sof-01',
    name: 'Kensington Executive 3-Seater Chesterfield Sofa',
    category: 'Office Sofas',
    subtitle: 'Hand-Tufted Italian Leather with Solid Walnut Feet',
    price: 5200,
    originalPrice: 5900,
    rating: 4.94,
    reviewsCount: 42,
    image: '/images/mesterimage/photo_16_2026-08-25_17-40-51.jpg',
    tags: ['Hand-Tufted', 'Chesterfield', 'Executive Lounge'],
    materials: ['Top 2% Hand-Selected Italian Leather', 'Kiln-Dried Hardwood Frame'],
    description: 'Classic British heritage refined for modern executive suites. Deep diamond button-tufting applied entirely by hand by master craftsmen.',
    dimensions: 'W 240cm x D 98cm x H 78cm',
    leadTime: 'Shipped in 2 Weeks',
    colorSwatches: [
      { name: 'Vintage Cigar Tan', hex: '#78350F' },
      { name: 'Midnight Charcoal', hex: '#18181B' },
      { name: 'Deep Emerald Leather', hex: '#064E3B' }
    ],
    inStock: true
  }
];

// HAPPY CUSTOMER PROJECTS (Featured Projects & Portfolio)
export const FEATURED_PROJECTS: ProjectShowcase[] = [
  {
    id: 'proj-01',
    title: 'Commercial Bank International Headquarters',
    client: 'Commercial Bank S.A.',
    location: 'Zurich Financial District, Switzerland',
    category: 'Executive Conference & Reception Suites',
    image: '/images/mesterimage/photo_17_2026-08-25_17-40-51.jpg',
    gallery: [
      '/images/mesterimage/photo_17_2026-08-25_17-40-51.jpg',
      '/images/mesterimage/photo_18_2026-08-25_17-40-51.jpg',
      '/images/mesterimage/photo_19_2026-08-25_17-40-51.jpg'
    ],
    completionYear: '2026',
    scope: '14 Boardrooms, 120 Executive Offices, Main Lobby Marble Reception',
    testimonialQuote: 'MASTER FURNITURE delivered a pristine level of architectural millwork and custom boardroom tables that exceeded our board expectations. Delivery was impeccably white-glove.',
    clientRole: 'Head of Infrastructure & Design'
  },
  {
    id: 'proj-02',
    title: 'Skyline Penthouse & Private Office',
    client: 'Private Tech Investor',
    location: 'Dubai Marina Penthouse',
    category: 'Private Residence & Executive Suite',
    image: '/images/mesterimage/photo_20_2026-08-25_17-40-51.jpg',
    gallery: [
      '/images/mesterimage/photo_20_2026-08-25_17-40-51.jpg',
      '/images/mesterimage/photo_21_2026-08-25_17-40-51.jpg'
    ],
    completionYear: '2025',
    scope: 'Custom Master Suite, Executive Desk, Custom 12-Seat Dining Table',
    testimonialQuote: 'The 3D spatial visualizer allowed us to customize every marble vein and leather tone before production. Unrivaled quality.',
    clientRole: 'Penthouse Owner'
  },
  {
    id: 'proj-03',
    title: 'Grand Horizon Boutique Hotel',
    client: 'Horizon Hospitality Group',
    location: 'Paris, France',
    category: 'Lounge, Reception & Workstations',
    image: '/images/mesterimage/photo_22_2026-08-25_17-40-51.jpg',
    gallery: [
      '/images/mesterimage/photo_22_2026-08-25_17-40-51.jpg',
      '/images/mesterimage/photo_23_2026-08-25_17-40-51.jpg'
    ],
    completionYear: '2025',
    scope: 'Custom Reception Desks, 45 Lounge Sofas, VIP Suite Tables',
    testimonialQuote: 'Outstanding timber finishing and durability. Our international guests compliment the lobby craftsmanship daily.',
    clientRole: 'Director of Hotel Operations'
  }
];

// TEAM MEMBERS
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-01',
    name: 'Giovanni Moretti',
    role: 'Chief Master Furniture Artisan',
    experience: '34 Years Furniture Atelier Experience',
    image: '/images/mesterimage/photo_24_2026-08-25_17-40-51.jpg',
    bio: 'Former chief artisan in Brianza, Italy. Specializes in hand-selected hardwood joinery, carved veneers, and zero-VOC oil finishing.'
  },
  {
    id: 'tm-02',
    name: 'Helena Vance',
    role: 'Head of Architectural Spatial Planning',
    experience: '18 Years Commercial Interior Design',
    image: '/images/mesterimage/photo_25_2026-08-25_17-40-51.jpg',
    bio: 'Leads our 3D spatial planning team in Zurich, matching corporate brand identities with bespoke marble and timber furniture partitions.'
  },
  {
    id: 'tm-03',
    name: 'Marcus Sterling',
    role: 'Global Quality & Sustainability Director',
    experience: '22 Years Timber Quality Control',
    image: '/images/mesterimage/photo_26_2026-08-25_17-40-51.jpg',
    bio: 'Oversees FSC® wood certification, zero-emission leather tanning processes, and 10-year structural frame guarantees.'
  }
];

// CERTIFICATIONS & QUALITY GUARANTEES
export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-01',
    title: 'FSC® Certified Sustainable Hardwoods',
    issuer: 'Forest Stewardship Council International',
    year: '2026',
    description: '100% of our solid American Walnut, White Oak, and Ash are harvested from responsibly managed Appalachian forests.',
    icon: 'TreePine'
  },
  {
    id: 'cert-02',
    title: 'ISO 9001:2015 Quality Management',
    issuer: 'TÜV Rheinland Germany',
    year: '2026',
    description: 'Strict manufacturing, joinery tolerance, and white-glove inspection protocols at our European production facilities.',
    icon: 'ShieldCheck'
  },
  {
    id: 'cert-03',
    title: 'Zero-VOC Italian Vegetable Tanned Hides',
    issuer: 'VERAPELLE Italian Leather Consortium',
    year: '2026',
    description: 'Non-toxic, hypoallergenic leather processing guaranteeing rich natural aging without harmful chemical off-gassing.',
    icon: 'Award'
  }
];

// FREQUENTLY ASKED QUESTIONS (FAQS)
export const FAQS: FAQItem[] = [
  {
    id: 'faq-01',
    category: 'Orders & Customization',
    question: 'Can we order custom dimensions for reception desks or conference tables?',
    answer: 'Yes! Over 60% of our orders are bespoke. Our in-house architectural team provides 3D CAD drawings and fabric/marble samples tailored to your exact floor plan.'
  },
  {
    id: 'faq-02',
    category: 'Quality & Warranty',
    question: 'What warranty is included with MASTER FURNITURE products?',
    answer: 'All furniture carries a 10-Year Structural Frame Warranty and a 3-Year Surface & Upholstery Guarantee. We also offer annual white-glove leather conditioning services.'
  },
  {
    id: 'faq-03',
    category: 'Delivery & Assembly',
    question: 'How does White-Glove VIP Delivery work for corporate buildings?',
    answer: 'Our certified freight team manages freight elevator reservations, inside room placement, complete assembly, cable routing, and full packing material removal.'
  },
  {
    id: 'faq-04',
    category: 'Corporate Billing',
    question: 'Do you issue Pro-Forma invoices and accept corporate bank transfers?',
    answer: 'Yes, we issue formal VAT/Tax Pro-Forma Invoices for corporate procurement, architectural firms, and estate managers with wire transfer options.'
  }
];

// NEWS & ARTICLES
export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-01',
    title: 'The Evolution of C-Suite Furniture: Integrating AI Cable Management & Natural Marble',
    excerpt: 'How modern executive offices are blending 24K gold accents with hidden wireless charging channels.',
    date: 'August 20, 2026',
    readTime: '4 min read',
    image: '/images/mesterimage/photo_27_2026-08-25_17-40-51.jpg',
    author: 'Helena Vance',
    category: 'Office Architecture'
  },
  {
    id: 'news-02',
    title: 'Why FSC-Certified Solid Walnut Outlasts Synthetic Veneers in Corporate Boardrooms',
    excerpt: 'An architectural deep-dive into moisture seasoning, grain matching, and structural durability.',
    date: 'August 12, 2026',
    readTime: '6 min read',
    image: '/images/mesterimage/photo_28_2026-08-25_17-40-51.jpg',
    author: 'Giovanni Moretti',
    category: 'Material Science'
  }
];
