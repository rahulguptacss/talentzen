export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface TopbarData {
  phone: string;
  email: string;
  hours: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface HeaderData {
  logo: string;
  logoText: string;
  logoAccent: string;
  tagline: string;
  navLinks: NavLink[];
  ctaButton: {
    label: string;
    href: string;
  };
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  platform: "linkedin" | "instagram" | "facebook" | "x";
  href: string;
  label: string;
}

export interface FooterData {
  logo: string;
  logoText: string;
  logoAccent: string;
  tagline: string;
  description: string;
  topBanner: {
    title: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  columns: FooterColumn[];
  socialLinks: SocialLink[];
  legalLinks: { label: string; href: string }[];
  copyright: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
  imageAlt: string;
  bottomDividerText: string;
}

export interface AboutData {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights?: { title: string; description: string }[];
}

export interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  icon: string;
  image?: string;
  details?: string;
}

export interface ServicesData {
  eyebrow: string;
  title: string;
  subtitle?: string;
  viewAllLabel?: string;
  viewAllHref?: string;
  items: ServiceItem[];
}

export interface IndustryItem {
  slug: string;
  title: string;
  image: string;
  imageAlt: string;
  description: string;
}

export interface IndustriesData {
  eyebrow: string;
  title: string;
  items: IndustryItem[];
}

export interface WhyChooseFeature {
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseData {
  eyebrow: string;
  title: string;
  subtitle?: string;
  badgeText?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image: string;
  imageAlt: string;
  features: WhyChooseFeature[];
}

export interface ProcessStep {
  title: string;
  description: string;
  icon: string;
}

export interface ProcessData {
  eyebrow: string;
  title: string;
  steps: ProcessStep[];
}

export interface JobItem {
  id: string;
  company: string;
  initials: string;
  title: string;
  category: string;
  description: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  experience?: string;
  workplace?: string;
  department?: string;
  overview?: string;
  responsibilities?: string[];
  requirements?: string[];
  skills?: string[];
  benefits?: { title: string; description: string }[];
  companyAbout?: string;
  ctaLabel: string;
  href: string;
}

export interface CareersData {
  eyebrow: string;
  title: string;
  subtitle?: string;
  viewAllLabel?: string;
  viewAllHref?: string;
  jobs: JobItem[];
}

export interface CtaBannerData {
  title: string;
  subtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
}

export interface ContactData {
  eyebrow: string;
  title: string;
  subtitle: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface BlogData {
  eyebrow: string;
  title: string;
  subtitle: string;
  posts: BlogPost[];
}

export interface VisionPillar {
  title: string;
  description: string;
  icon: string;
}

export interface VisionData {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  pillars: VisionPillar[];
}

export interface MissionData {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  goals: { title: string; description: string; icon: string }[];
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  fullBio?: string[];
  expertise?: { title: string; description: string }[];
  skills?: { name: string; level: number }[];
  journey?: { title: string; description: string }[];
  approach?: string;
}

export interface TeamData {
  eyebrow: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

export interface StatisticsData {
  items: StatItem[];
}

export interface ClientItem {
  name: string;
  color: string;
  logo?: string;
}

export interface ClientsData {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  items: ClientItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: FaqItem[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  image: string;
  rating: number;
}

export interface TestimonialsData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface PricingPlan {
  name: string;
  description: string;
  monthlyPrice: string;
  annualPrice: string;
  period: string;
  featured?: boolean;
  icon: string;
  features: string[];
  ctaLabel: string;
}

export interface PricingData {
  title: string;
  subtitle: string;
  monthlyLabel: string;
  annualLabel: string;
  footnote: string;
  contactLabel: string;
  contactHref: string;
  plans: PricingPlan[];
}

export interface PolicySectionItem {
  title: string;
  body: string;
}

export interface PolicyData {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  intro: string;
  items: PolicySectionItem[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaTitleHighlight: string;
  ctaSubtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface CareerCultureCard {
  title: string;
  description: string;
  icon: string;
}

export interface CareerOpening {
  title: string;
  location: string;
  type: string;
  description: string;
}

export interface CareersPageData {
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroImage: string;
  heroImageAlt: string;
  lifeTitle: string;
  lifeSubtitle: string;
  cultureCards: CareerCultureCard[];
  openingsTitle: string;
  openingsSubtitle: string;
  openings: CareerOpening[];
  bottomCtaTitle: string;
  bottomCtaSubtitle: string;
  bottomCtaLabel: string;
}

export interface CaseStudyItem {
  slug: string;
  client: string;
  industry: string;
  title: string;
  metric: string;
  metricLabel: string;
  summary: string;
  image: string;
  challenge?: string;
  solution?: string;
  results?: string[];
  timeline?: string;
  rolesPlaced?: string;
}

export interface CaseStudiesData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: CaseStudyItem[];
}

export interface SectionsData {
  hero: HeroData;
  about: AboutData;
  statistics: StatisticsData;
  clients: ClientsData;
  faq: FaqData;
  testimonials: TestimonialsData;
  pricing: PricingData;
  privacyPolicy: PolicyData;
  termsConditions: PolicyData;
  careersPage: CareersPageData;
  caseStudies: CaseStudiesData;
  vision: VisionData;
  mission: MissionData;
  team: TeamData;
  services: ServicesData;
  industries: IndustriesData;
  whyChoose: WhyChooseData;
  process: ProcessData;
  careers: CareersData;
  blog: BlogData;
  contact: ContactData;
}

export interface PageBlock {
  key: string;
  component: string;
}

export interface PageConfig {
  title: string;
  subtitle?: string;
  current: string;
  components: PageBlock[];
}

export interface TemplateData {
  common: {
    Topbar: TopbarData;
    Header: HeaderData;
    Footer: FooterData;
  };
  pages: Record<string, PageConfig>;
  sections: SectionsData;
}

export interface SiteData {
  categories: {
    Recruitment: {
      templateComponents: {
        "template-1": TemplateData;
      };
    };
  };
}
