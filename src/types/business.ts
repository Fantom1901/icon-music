import type { LucideIcon } from "lucide-react";

export interface BusinessService {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface BusinessCase {
  client: string;
  task: string;
  imageSrc: string;
}
