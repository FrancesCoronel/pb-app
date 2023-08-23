import { useState, useCallback, useEffect } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { Database } from "@/types/supabase";

export const useProfile = (user_id: string) => {
  const [loading, setLoading] = useState(true);
  const supabase = createClientComponentClient<Database>();
  const [avatar_url, setAvatarUrl] = useState<string | null>(null);
  const [fullname, setFullname] = useState<string | null>(null);

  const getProfile = useCallback(async () => {
    try {
      setLoading(true);

      let { data, error, status } = await supabase
        .from("users")
        .select(`full_name, avatar_url`)
        .eq("id", user_id)
        .single();

      if (error && status !== 406) {
        throw error;
      }

      if (data) {
        setFullname(data.full_name);
        setAvatarUrl(data.avatar_url);
      }
    } catch (error) {
      alert("Error loading user data!");
    } finally {
      setLoading(false);
    }
  }, [supabase, user_id]);

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  return {
    loading,
    avatar_url,
    fullname,
  };
};
