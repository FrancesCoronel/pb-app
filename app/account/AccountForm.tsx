"use client";

import Avatar from "@/app/account/Avatar";
import { SwmIconsDuotoneArrowLeft } from "@/icons/SwmIconsDuotoneArrowLeft";
import { Database } from "@/types/supabase";
import {
  Session,
  createClientComponentClient,
} from "@supabase/auth-helpers-nextjs";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

export default function AccountForm({ session }: { session: Session | null }) {
  const supabase = createClientComponentClient<Database>();
  const [loading, setLoading] = useState(true);
  const [fullname, setFullname] = useState<string | null>(null);
  const [avatar_url, setAvatarUrl] = useState<string | null>(null);
  const user = session?.user;

  const getProfile = useCallback(async () => {
    try {
      setLoading(true);

      let { data, error, status } = await supabase
        .from("users")
        .select(`full_name, avatar_url`)
        .eq("id", user?.id)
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
  }, [user, supabase]);

  useEffect(() => {
    getProfile();
  }, [user, getProfile]);

  async function updateProfile({
    avatar_url,
  }: {
    fullname: string | null;
    avatar_url: string | null;
  }) {
    try {
      setLoading(true);

      let { error } = await supabase.from("users").upsert({
        id: user?.id as string,
        full_name: fullname,
        avatar_url,
        updated_at: new Date().toISOString(),
      });
      if (error) throw error;
      alert("Profile updated!");
    } catch (error) {
      alert("Error updating the data!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-widget bg-white p-8 rounded-lg shadow-md space-y-6">
      <Link href="/" className="z-20 absolute">
        <SwmIconsDuotoneArrowLeft className="back-arrow" />
      </Link>
      <Avatar
        uid={user!.id}
        url={avatar_url}
        size={150}
        onUpload={(url) => {
          setAvatarUrl(url);
          updateProfile({ fullname, avatar_url: url });
        }}
      />
      <div className="flex flex-col space-y-2">
        <label htmlFor="email" className="op-dark-gray font-medium">
          Email
        </label>
        <input
          id="email"
          type="text"
          value={session?.user.email}
          disabled
          className="px-4 py-2 border rounded-md"
        />
      </div>
      <div className="flex flex-col space-y-2">
        <label htmlFor="fullName" className="op-dark-gray font-medium">
          Full Name
        </label>
        <input
          id="fullName"
          type="text"
          value={fullname || ""}
          onChange={(e) => setFullname(e.target.value)}
          className="px-4 py-2 border rounded-md"
        />
      </div>

      <div>
        <button
          onClick={() => updateProfile({ fullname, avatar_url })}
          disabled={loading}
          className={`w-full py-2 px-4 bg-op-teal hover:bg-op-charcoal text-white font-semibold rounded-md transition duration-300 ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Loading ..." : "Update"}
        </button>
      </div>

      <div>
        <form action="/auth/logout" method="post">
          <button
            type="submit"
            className="w-full py-2 px-4 bg-gray-200 hover:bg-gray-300 text-op-charcoal font-semibold rounded-md transition duration-300"
          >
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
