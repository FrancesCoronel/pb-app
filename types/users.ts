import { Database } from "@/types/supabase";

export type Users = Database["public"]["Tables"]["users"]["Row"];
