import { Comments } from "@/types/comments";
import { Database } from "@/types/supabase";

export type Requests = Database["public"]["Tables"]["requests"]["Row"];

export interface NewRequest {
  title: string;
  description: string;
  created_at: string;
  category: RequestCategory;
  priority: RequestPriority;
  anonymous: boolean;
  user_id: string;
  upvotes: number; // Random number
}

export interface ExistingRequest extends NewRequest {
  id: string;
  comments: Comments[];
}

export type RequestPriority = "Low" | "Medium" | "High";

export type RequestCategory =
  | "Transportation"
  | "Leisure"
  | "Public Health"
  | "Environment & Green Initiatives"
  | "Education & Youth Programs"
  | "Community Development"
  | "Safety & Security"
  | "Arts & Culture"
  | "Economic & Business Support"
  | "Technology & Infrastructure";

/**
 * Transportation: Concerns routes, public transit, infrastructure, bike lanes, pedestrian paths, etc.
 *
 * Leisure: Encompasses recreational activities, hobbies, events,festivals, and other leisurely pursuits.
 *
 * Public Health: Deals with community clinics, health awareness programs, vaccination drives, etc.
 *
 * Environment & Green Initiatives: Addresses tree planting, recycling programs, green space development, renewable energy projects, etc.
 *
 * Education & Youth Programs: Focuses on schools, after-school programs, scholarships, libraries, and youth camps.
 *
 * Community Development: Entails community gardens, public spaces, neighborhood beautification, etc.
 *
 * Safety & Security: Concerns street lighting, emergency preparedness, neighborhood watch programs, etc.
 *
 * Arts & Culture: Covers public art installations, cultural festivals, local artist funds, and museums.
 *
 * Economic & Business Support: Relates to local business grants, job fairs, entrepreneurial programs, etc.
 *
 * Technology & Infrastructure: Embraces public Wi-Fi spots, tech hubs, digital education, and infrastructure improvement.
 */
