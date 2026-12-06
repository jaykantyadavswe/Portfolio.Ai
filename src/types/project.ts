import type { LucideIcon } from "lucide-react";

export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  icon: LucideIcon;
  status: ProjectStatus;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}