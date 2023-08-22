import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { createClient } from "@supabase/supabase-js";
import { RequestDetail } from "@/app/screens/RequestDetail/RequestDetail";

const SUPABASE_URL = "YOUR_SUPABASE_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function RequestDetailRoute() {
  const router = useRouter();
  const { requestId } = router.query;
  const [request, setRequest] = useState(null);

  useEffect(() => {
    if (requestId) {
      async function fetchRequest() {
        const { data, error } = await supabase
          .from("comments")
          .select("*")
          .eq("id", requestId)
          .single();
        if (data) setRequest(data);
        if (error) console.error(error);
      }

      fetchRequest();
    }
  }, [requestId]);

  return (
    // Render the request details
    <RequestDetail />
  );
}
