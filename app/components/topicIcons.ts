import {
  Globe,
  Landmark,
  Map,
  Scale,
  Shield,
  TrendingUp,
  Users,
  Vote,
  type LucideIcon,
} from "lucide-react";
import type { TopicId } from "@/app/data/columns";

export const topicIcons: Record<TopicId, LucideIcon> = {
  constitution: Scale,
  democracy: Vote,
  parties: Users,
  "civil-military": Shield,
  federalism: Map,
  economy: TrendingUp,
  history: Landmark,
  world: Globe,
};
