export interface ICaseStudyResult {
  value: string;
  label: string;
}

export interface ICaseStudySummary {
  role: string;
  team: string;
  timeline: string;
  stack: string;
  results: ICaseStudyResult[];
}

export interface IPostData {
  title: string;
  date: Date;
  tags: string[];
  summary: string;
  author: string;
  banner: string;
  /** Present on case studies: rendered as an "at a glance" block for skimmers */
  caseStudy?: ICaseStudySummary;
}
