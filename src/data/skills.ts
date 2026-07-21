import type { Skill } from '../types';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub, FaRobot } from 'react-icons/fa';

export const skills: Skill[] = [
  {
    name: "HTML",
    category: "technical",
    icon: FaHtml5,
    level: 95,
  },
  {
    name: "CSS",
    category: "technical",
    icon: FaCss3Alt,
    level: 90,
  },
  {
    name: "JavaScript (Basic to Intermediate)",
    category: "technical",
    icon: FaJs,
    level: 85,
  },
  {
    name: "React.js",
    category: "technical",
    icon: FaReact,
    level: 80,
  },
  {
    name: "Git",
    category: "tools",
    icon: FaGitAlt,
    level: 85,
  },
  {
    name: "GitHub",
    category: "tools",
    icon: FaGithub,
    level: 90,
  },
  {
    name: "Artificial Intelligence (AI tools)",
    category: "tools",
    icon: FaRobot,
    level: 88,
  },
];
