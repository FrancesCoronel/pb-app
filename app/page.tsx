import Login from "@/app/login/page";
import AccountButton from "@/components/AccountButton/AccountButton";
import LogoutButton from "@/components/LogoutButton/LogoutButton";
import PendingRequests from "@/screens/PendingRequests/PendingRequests";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

export default async function Index() {
  const supabase = createServerComponentClient({ cookies });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      {user ? (
        <>
          <PendingRequests user={user} />
        </>
      ) : null}
    </>
  );
}
