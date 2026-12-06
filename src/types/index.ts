export interface ExperienceItem {
  role: string; company: string; type: string; location: string; period: string; points: string[]; tags: string[];
}
export interface ProjectItem {
  title: string; subtitle: string; tech: string[]; features: string[]; github?: string; badge?: string;
}
export interface SmallProject { title: string; tech: string; description: string }
export interface Certification { title: string; issuer: string; date: string }
export interface SkillGroup { title: string; items: string[] }
