export type Category =
  | 'All'
  | 'Reception Desks'
  | 'Standard Office Tables'
  | 'Standard Office Shelves'
  | 'Standard Workstations'
  | 'Standard Managerial Tables'
  | 'Executive Managerial Tables'
  | 'Executive Shelves'
  | 'Meeting Tables'
  | 'Executive Conference Tables'
  | 'Podiums'
  | 'Coffee Tables'
  | 'Office Chairs'
  | 'Office Sofas';

export interface ColorSwatch {
  name: string;
  hex: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  subtitle: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery?: string[];
  tags: string[];
  materials: string[];
  description: string;
  dimensions: string;
  weight?: string;
  leadTime: string;
  colorSwatches: ColorSwatch[];
  inStock: boolean;
  featured?: boolean;
  badge?: string;
}

export interface CartItem {
  product: Product;
  selectedColor: ColorSwatch;
  selectedMaterial: string;
  quantity: number;
}

export interface ProjectShowcase {
  id: string;
  title: string;
  client: string;
  location: string;
  category: string;
  image: string;
  gallery: string[];
  completionYear: string;
  scope: string;
  testimonialQuote: string;
  clientRole: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
  bio: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Orders & Customization' | 'Quality & Warranty' | 'Delivery & Assembly' | 'Corporate Billing';
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  category: string;
}

export interface RoomConfig {
  roomType: 'living' | 'bedroom' | 'dining' | 'executive_office';
  wallColor: { name: string; hex: string; style: string };
  flooring: { name: string; texture: string; hex: string };
  lighting: { name: string; overlay: string; icon: string };
  selectedSofaMaterial: { name: string; color: string; hex: string };
}

export interface QuoteRequestData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  projectType: string;
  notes: string;
}
