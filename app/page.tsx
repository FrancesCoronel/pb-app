import AccountButton from "@/components/AccountButton/AccountButton";
import LogoutButton from "@/components/LogoutButton/LogoutButton";
import PendingRequests from "@/screens/PendingRequests/PendingRequests";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import Link from "next/link";

export default async function Index() {
  const supabase = createServerComponentClient({ cookies });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="w-full flex flex-col items-center">
      {user ? (
        <div className="flex items-center gap-4">
          Hey, {user.email}!
          <AccountButton />
          <LogoutButton />
        </div>
      ) : (
        <Link
          href="/login"
          className="py-2 px-4 rounded-md no-underline bg-btn-background hover:bg-btn-background-hover"
        >
          Login
        </Link>
      )}
      <div className="w-full max-w-4xl flex flex-col items-center p-3">
        <PendingRequests />
      </div>
    </div>
  );
}
