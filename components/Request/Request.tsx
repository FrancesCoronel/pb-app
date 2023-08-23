import Priority from "@/components/Priority/Priority";
import { Flyout1 } from "@/icons/Flyout1";
import { SwmIconsOutlineArrowUpSmall3 } from "@/icons/SwmIconsOutlineArrowUpSmall3";
import { SwmIconsOutlineMessageCircle3 } from "@/icons/SwmIconsOutlineMessageCircle3";
import { ExistingRequest } from "@/types/requests";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { Database } from "@/types/supabase";
import UserImage from "@/components/UserImage/UserImage";

interface Props {
  request: ExistingRequest;
}

export default function Request(props: Props) {
  const {
    title,
    description,
    category,
    priority,
    anonymous,
    created_at,
    user_id,
    upvotes,
    comments,
  } = props.request;

  // fetch image and name from user id using supabase - use example from account page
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
  }, [supabase]);

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  // handle upvote by updating the record in supabase
  // limit upvote to once per user
  const handleUpvote = () => {
    console.log("upvote");
  };

  // convert created at date to time ago
  const timeAgo = (date: string) => {
    const seconds = Math.floor(
      (new Date().getTime() - new Date(date).getTime()) / 1000
    );

    let interval = seconds / 31536000;

    if (interval > 1) {
      return Math.floor(interval) + " years";
    }
    interval = seconds / 2592000;
    if (interval > 1) {
      return Math.floor(interval) + " months";
    }
    interval = seconds / 86400;
    if (interval > 1) {
      return Math.floor(interval) + " days";
    }
    interval = seconds / 3600;
    if (interval > 1) {
      return Math.floor(interval) + " hours";
    }
    interval = seconds / 60;
    if (interval > 1) {
      return Math.floor(interval) + " minutes";
    }
    return "a few seconds";
  };

  // get first name and last name first letter format of Beatrice F. from full name
  const name = fullname?.split(" ");
  const firstName = name?.[0];
  const lastName = name?.[1];
  const lastLetter = lastName?.charAt(0);
  let fullName = lastName ? `${firstName} ${lastLetter}.` : fullname;

  // if anonymous, set full name to anonymous
  if (anonymous) {
    fullName = "Anonymous";
  }

  // get text depending on number of upvotes
  const numUpvotesText = upvotes > 1 ? "upvotes" : "upvote";

  // get number of comments
  const numComments = comments.length;
  // get text depending on number of comments
  const numCommentsText = numComments > 1 ? "comments" : "comment";

  if (loading) {
    return (
      <div className="bg-white shadow-sm relative">
        <div className="w-full p-[16px]">Loading requests...</div>
      </div>
    );
  } else {
    return (
      <div className="bg-white shadow-sm relative">
        <div className="w-full p-[16px]">
          <div className="flex justify-between space-x-2">
            <div className="flex items-center space-x-2">
              {!anonymous && avatar_url && (
                <UserImage url={avatar_url} size={24} />
              )}
              <div className="flex flex-col space-y-1">
                <div className="text-op-charcoal text-xs">{fullName}</div>
                <div className="text-op-dark-gray text-xs">
                  {timeAgo(created_at)} • {category}
                </div>
              </div>
            </div>
            <Link href="#">
              <Flyout1 className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-[8px] mb-[16px]">
            <div className="flex items-center">
              <div className="text-op-black whitespace-nowrap">{title}</div>
              <Priority priority={priority} />
            </div>
            <p className="text-op-dark-gray leading-6">{description}</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleUpvote}
              className="flex items-center space-x-1"
            >
              <SwmIconsOutlineArrowUpSmall3 className="h-6 w-6" />
              <div className="text-op-teal text-base leading-6 whitespace-nowrap">
                {upvotes} {numUpvotesText}
              </div>
            </button>
            <Link href="#" className="flex items-center space-x-1">
              <SwmIconsOutlineMessageCircle3 className="h-6 w-6" />
              <div className="text-op-teal text-base leading-6 whitespace-nowrap">
                {numComments} {numCommentsText}
              </div>
            </Link>
          </div>
        </div>
      </div>
    );
  }
}
