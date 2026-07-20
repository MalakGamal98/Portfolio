import type { Skill } from '../types';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub, FaRobot } from 'react-icons/fa';

export const skills: Skill[] = [
  {
    name: "HTML",
    category: "technical",
    icon: FaHtml5,
  },
  {
    name: "CSS",
    category: "technical",
    icon: FaCss3Alt,
  },
  {
    name: "JavaScript (Basic to Intermediate)",
    category: "technical",
    icon: FaJs,
  },
  {
    name: "React.js",
    category: "technical",
    icon: FaReact,
  },
  {
    name: "Git",
    category: "tools",
    icon: FaGitAlt,
  },
  {
    name: "GitHub",
    category: "tools",
    icon: FaGithub,
  },
  {
    name: "Artificial Intelligence (AI tools)",
    category: "tools",
    icon: FaRobot,
  },
];
