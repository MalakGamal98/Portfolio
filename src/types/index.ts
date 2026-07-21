import type { IconType } from 'react-icons';

export interface PersonalInfo {
  name: string;
  title: string;
  institution: string;
  email: string;
  phone: string;
  location: string;
  graduationYear: number;
  github: string;
  linkedin: string;
  resumeUrl: string;
  academicYear: string;
  englishLevel: string;
  instagram?: string;
}

export interface Skill {
  name: string;
  category: 'technical' | 'tools';
  icon: IconType;
  level: number;
}

export interface Project {
  title: string;
  live: string;
  github: string;
  description: string;
  tags?: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface CareerPhase {
  phase: string;
  timeframe: string;
  tasks: string[];
}
