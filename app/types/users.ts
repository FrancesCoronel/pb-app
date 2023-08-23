import { Database } from "@/app/types/supabase";

export type Users = Database["public"]["Tables"]["users"]["Row"];
