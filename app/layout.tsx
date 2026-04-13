import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import "./globals.css";
import { cookies } from "next/headers";
import AccountButton from "@/components/AccountButton/AccountButton";
import LogoutButton from "@/components/LogoutButton/LogoutButton";
import { useProfile } from "@/hooks/useProfile";
import { getName } from "@/lib/helpers";
import Login from "@/app/login/page";

export const metadata = {
  title: "CommunityMate | Empower Your Voice in Budgeting",
  description:
    "Become an active participant in the destiny of your community's finances. With CommunityMate, you're not just a member; you're a decision-maker.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createServerComponentClient({ cookies });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="en">
      <body>
        <main className="min-h-screen bg-op-teal flex flex-col items-center justify-center">
          <div className="w-full flex flex-col items-center">
            <div className="w-full max-w-4xl flex flex-col items-center p-3">
              <div className="flex items-center gap-4 p-2 text-black">
                {user && <>Welcome, {user.email}!</>}
              </div>
              {user && (
                <div className="flex items-center gap-4 p-2 mb-4">
                  <AccountButton />
                  <LogoutButton />
                </div>
              )}
              <div className="bg-white flex flex-row justify-center relative rounded-md">
                <div className="bg-white h-[650px] overflow-y-scroll relative w-[370px] border-[5px] border-op-charcoal rounded-md">
                  {user ? children : <Login />}
                </div>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
