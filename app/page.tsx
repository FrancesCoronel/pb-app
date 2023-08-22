import { PendingRequests } from "@/app/screens/PendingRequests/PendingRequests";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import AuthForm from "@/app/components/AuthForm";

// const SUPABASE_URL = process.env.SUPABASE_URL;
// const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

// const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default function Home() {
  // const [requests, setRequests] = useState([]);

  // useEffect(() => {
  //   async function fetchRequests() {
  //     const { data, error } = await supabase.from("comments").select("*");
  //     if (data) setRequests(data);
  //     if (error) console.error(error);
  //   }

  //   fetchRequests();
  // }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <PendingRequests />
      {/* <div className="col-6 auth-widget">
        <AuthForm />
      </div> */}
    </main>
  );
}
