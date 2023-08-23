import { Database } from "@/types/supabase";

export type Comments = Database["public"]["Tables"]["comments"]["Row"];

export interface NewComment {
  created_at: string;
  description: string;
  likes: number;
  request_id: string;
  user_id: string;
}
