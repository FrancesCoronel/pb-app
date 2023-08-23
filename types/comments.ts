import { Database } from "@/types/supabase";

export type Comments = Database["public"]["Tables"]["comments"]["Row"];
