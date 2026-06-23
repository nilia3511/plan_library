export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  featured: boolean;
  gradient: string;
  year: string;
}

export interface Skill {
  name: string;
  category: "modeling" | "texturing" | "engine" | "other";
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
  description: string;
}
