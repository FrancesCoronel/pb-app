import { useState, useCallback, useEffect } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { Database } from "@/types/supabase";
import { Comments } from "@/types/comments";

export const useComments = (request_id: string) => {
  const supabase = createClientComponentClient<Database>();

  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState<Comments[]>([]);

  const getComments = useCallback(async () => {
    try {
      setLoading(true);

      let { data, error, status } = await supabase
        .from("comments")
        .select()
        .eq("request_id", request_id);

      if (error && status !== 406) throw error;

      if (data) {
        setComments(data);
      }
    } catch (error) {
      alert("Error loading user data!");
    } finally {
      setLoading(false);
    }
  }, [supabase, request_id]);

  useEffect(() => {
    getComments();
  }, [getComments]);

  return {
    loading,
    comments,
  };
};
