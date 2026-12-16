export interface IHeroPosition {
  label: string;
  text: string;
}

export interface ICtaLink {
  text: string;
  href: string;
}

export interface IProofItem {
  value: string;
  label: string;
  note?: string;
}

export interface IHeroContent {
  roleLabel: string;
  titleLines: string[];
  subtitle: string;
  primaryCta: ICtaLink;
  secondaryCta: ICtaLink;
  currentPosition: IHeroPosition;
  location: string;
  proof: IProofItem[];
}

export interface IStat {
  number: string;
  label: string;
}

export interface IAboutContent {
  sectionNum: string;
  sectionTitle: string;
  leadParagraph: string;
  bodyParagraph: string;
  stats: IStat[];
}

export interface IWorkflowStep {
  name: string;
  description: string;
}

export interface IHowIWorkContent {
  sectionNum: string;
  sectionTitle: string;
  heading: string;
  intro: string;
  steps: IWorkflowStep[];
  lightFlow: string;
  beliefs: string[];
  repoNote: string;
  repoLinkText: string;
  repoUrl: string;
}

export interface IFeaturedWork {
  label: string;
  title: string;
  summary: string;
  href: string;
  tags: string[];
  results: IProofItem[];
}

export interface ILabLink {
  label: string;
  title: string;
  summary: string;
  href: string;
  linkText: string;
  tags: string[];
}

export interface IWorkContent {
  sectionNum: string;
  sectionTitle: string;
  ctaText: string;
  emptyStateMessage: string;
  featured?: IFeaturedWork;
  lab?: ILabLink;
}

export interface IBlogContent {
  sectionNum: string;
  sectionTitle: string;
  ctaText: string;
  cardLinkText: string;
}

export interface ISocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface IContactContent {
  sectionNum: string;
  sectionTitle: string;
  headingLines: string[];
  description: string;
  ctaText: string;
  email: string;
  builtWith?: string;
  builtWithLinkText?: string;
  builtWithUrl?: string;
  socialLinks: ISocialLink[];
}

export interface IHomeContent {
  hero: IHeroContent;
  about: IAboutContent;
  howIWork: IHowIWorkContent;
  work: IWorkContent;
  blog: IBlogContent;
  contact: IContactContent;
}
