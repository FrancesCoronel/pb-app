"use client";

import { Database } from "@/types/supabase";
import { Users } from "@/types/users";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function UserImage({
  url,
  size,
}: {
  url: Users["avatar_url"];
  size: number;
}) {
  const supabase = createClientComponentClient<Database>();
  const [avatarUrl, setAvatarUrl] = useState<Users["avatar_url"]>("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function downloadImage(path: string) {
      try {
        const { data, error } = await supabase.storage
          .from("avatars")
          .download(path);

        if (error) {
          console.log(error);
          throw error;
        }

        const url = URL.createObjectURL(data);
        setAvatarUrl(url);
        setLoaded(true);
      } catch (error) {
        console.log("Error downloading image: ", error);
      }
    }

    if (url) downloadImage(url);
  }, [url, supabase]);

  return (
    <div className="transition-all">
      {loaded && avatarUrl ? (
        <Image
          width={size}
          height={size}
          src={avatarUrl}
          alt="Avatar"
          className="avatar image rounded-full"
          style={{ height: size, width: size }}
        />
      ) : (
        <div
          className="avatar no-image"
          style={{ height: size, width: size }}
        />
      )}
    </div>
  );
}
