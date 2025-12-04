
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveLink?: string;
  repoLink?: string;
  imageId: string;
}

export interface SkillSet {
  cloud: string[];
  programming: string[];
  development: string[];
  security: string[];
  pentesting: string[];
  soft: string[];
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  author: string;
  date: string;
  imageId: string;
  category: string;
}
