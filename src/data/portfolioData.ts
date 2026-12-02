export type ProjectCategory = 'all' | 'branding' | 'ecommerce' | 'landing';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  tags: string[];
  year: string;
  client: string;
  palette: [string, string, string];
  previewHeadline: string;
  previewSubtext: string;
}

export interface SocialChannel {
  id: string;
  platform: string;
  handle: string;
  url: string;
}

export const TSION_PROFILE = {
  brand: 'Tsion Millon',
  fullName: 'Tsion Millon',
  role: 'UI/UX & Web Designer',
  tagline: 'I DESIGN DIGITAL EXPERIENCES THAT INSPIRE & CONNECT',
  shortNote:
    "I'm a UI/UX and Web Designer crafting elegant, functional and user-centered digital experiences.",
  availability: 'Available for Projects',
  email: 'tsionmillion62@gmail.com',
  emailHref: 'mailto:tsionmillion62@gmail.com',
  portraitSrc: '/assets/aistudio/photo_2026-12-02_16-00-31_466ddd61.jpg',
  instagramHandle: '@million.zion',
  instagramUrl: 'https://www.instagram.com/million.zion/',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'velvet-studio',
    number: '01',
    title: 'Velvet Studio',
    subtitle: 'Branding & Web Design',
    category: 'branding',
    tags: ['Branding', 'Web Design', 'UI/UX'],
    year: '2026',
    client: 'Velvet Studio',
    palette: ['#351018', '#5c1d2a', '#eadbc8'],
    previewHeadline: 'Elevating Brands with Purpose',
    previewSubtext: 'Editorial Identity',
  },
  {
    id: 'aurora-shop',
    number: '02',
    title: 'Aurora Shop',
    subtitle: 'E-Commerce Design',
    category: 'ecommerce',
    tags: ['UI/UX', 'E-Commerce', 'Web Design'],
    year: '2026',
    client: 'Aurora Shop',
    palette: ['#1d1814', '#463a2f', '#dfd0be'],
    previewHeadline: 'Timeless Pieces Modern Living',
    previewSubtext: 'Curated Storefront',
  },
  {
    id: 'mindspace',
    number: '03',
    title: 'Mindspace',
    subtitle: 'Landing Page Design',
    category: 'landing',
    tags: ['Landing Page', 'UI/UX', 'Web Design'],
    year: '2025',
    client: 'Mindspace',
    palette: ['#281e1c', '#4c2026', '#f0e5d7'],
    previewHeadline: 'Focus · Create · Elevate',
    previewSubtext: 'Product Landing UI',
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@million.zion',
    url: 'https://www.instagram.com/million.zion/',
  },
  {
    id: 'behance',
    platform: 'Behance',
    handle: 'tsionmillon',
    url: 'https://www.behance.net/',
  },
  {
    id: 'dribbble',
    platform: 'Dribbble',
    handle: 'tsionmillon',
    url: 'https://dribbble.com/',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'in/tsion-millon',
    url: 'https://www.linkedin.com/',
  },
];
