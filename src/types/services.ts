
import type { LucideIcon } from "lucide-react";

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  offerings: string[];
  status: "available" | "developing";
}
