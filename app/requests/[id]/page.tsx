"use client";

import { supabase } from "@/lib/supabase";
import RequestDetail from "@/screens/RequestDetail/RequestDetail";
import { ExistingRequest } from "@/types/requests";
import { useEffect, useState } from "react";

export default function RequestDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  const [request, setRequest] = useState<ExistingRequest>();

  if (!id) return null;

  console.log(id);

  useEffect(() => {
    if (id) {
      async function fetchRequest() {
        const { data, error } = await supabase
          .from("requests")
          .select("*")
          .eq("id", id)
          .single();
        if (data) setRequest(data);
        if (error) console.error(error);
      }

      console.log("id", id);
      console.log("request", request);
      console.log("request", request?.id);

      fetchRequest();
    }
  }, [id]);

  if (!request) {
    return (
      <div className="bg-white shadow-sm relative">
        <div className="w-full p-[16px]">Loading request...</div>
      </div>
    );
  }

  return (
    // Render the request details
    <RequestDetail request={request} />
  );
}
