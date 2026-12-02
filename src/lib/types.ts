import type {
  BLOG_CATEGORIES,
  NEWS_CATEGORIES,
  PUB_TYPES,
  TEAM_GROUPS,
} from "./constants";

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];
export type PubType = (typeof PUB_TYPES)[number];
export type TeamGroup = (typeof TEAM_GROUPS)[number];

export type NewsItem = {
  id: string;
  title: string;
  date: string;
  category: NewsCategory;
  summary?: string;
};
export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  author: string;
  date: string;
  coverUrl?: string;
  content: string;
  published: boolean;
};
export type LabEvent = {
  id: string;
  title: string;
  date: string;
  location: string;
  type: string;
  summary?: string;
  link?: string;
};
export type Project = {
  id: string;
  title: string;
  summary: string;
  field: string;
  status: "active" | "completed";
  year: number;
};
export type Publication = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PubType;
  url?: string;
};
export type DatasetItem = {
  id: string;
  title: string;
  description: string;
  kind: "Dataset" | "Tool";
  url?: string;
};
export type Product = {
  id: string;
  title: string;
  summary: string;
  status: "Available" | "In development";
  url?: string;
};
export type Member = {
  id: string;
  name: string;
  role: string;
  group: TeamGroup;
  email?: string;
  github?: string;
  photoUrl?: string;
  order: number;
};
export type Position = {
  id: string;
  title: string;
  type: string;
  location: string;
  summary: string;
  applyUrl?: string;
  active: boolean;
};
export type Area = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  tags: string[];
  icon: string;
  color: string;
  order: number;
};
export type LegalPage = {
  id: string;
  slug: string;
  title: string;
  body: string;
};

export type InfoCard = {
  title: string;
  text: string;
  icon: string;
  color: string;
};
export type About = {
  headline: string;
  highlight: string;
  description: string;
  cards: InfoCard[];
  values: InfoCard[];
  ctaTitle: string;
  ctaText: string;
};
export type SiteSettings = {
  paperStats: never[];
  name: string;
  logoUrl?: string;
  description: string;
  programLabel: string;
  programHref: string;
  heroTitle: string;
  heroHighlight: string;
  heroPhrases: string[];
  heroDescription: string;
  email: string;
  responseTime: string;
  offices: { label: string; address: string }[];
  phones: { label: string; number: string }[];
  socials: { key: string; href: string }[];
};

export type ListMap = {
  news: NewsItem;
  posts: BlogPost;
  events: LabEvent;
  projects: Project;
  publications: Publication;
  datasets: DatasetItem;
  products: Product;
  members: Member;
  positions: Position;
  areas: Area;
  pages: LegalPage;
};
export type SingletonMap = { site: SiteSettings; about: About };
