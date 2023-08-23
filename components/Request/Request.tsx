import Priority from "@/components/Priority/Priority";
import UserImage from "@/components/UserImage/UserImage";
import { useProfile } from "@/hooks/useProfile";
import { Flyout1 } from "@/icons/Flyout1";
import { SwmIconsOutlineArrowUpSmall3 } from "@/icons/SwmIconsOutlineArrowUpSmall3";
import { SwmIconsOutlineMessageCircle3 } from "@/icons/SwmIconsOutlineMessageCircle3";
import {
  getCommentsText,
  getName,
  getUpvotesText,
  timeAgo,
} from "@/lib/helpers";
import { ExistingRequest } from "@/types/requests";
import Link from "next/link";

interface Props {
  request: ExistingRequest;
}

export default function Request(props: Props) {
  const {
    id,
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

  const { loading, avatar_url, fullname } = useProfile(user_id);

  // handle upvote by updating the record in supabase
  // limit upvote to once per user
  const handleUpvote = () => {
    console.log("upvote");
  };

  if (loading) {
    return (
      <div className="bg-white shadow-sm relative">
        <div className="w-full p-[16px]">Loading request...</div>
      </div>
    );
  } else {
    return (
      <div className="bg-white shadow-sm relative" key={id}>
        <div className="w-full p-[16px]">
          <div className="flex justify-between space-x-2">
            <div className="flex items-center space-x-2">
              {!anonymous && avatar_url && (
                <UserImage url={avatar_url} size={24} />
              )}
              <div className="flex flex-col space-y-1">
                <div className="text-op-charcoal text-xs">
                  {fullname && getName(fullname, anonymous)}
                </div>
                <div className="text-op-dark-gray text-xs">
                  {timeAgo(created_at)} • {category}
                </div>
              </div>
            </div>
            <Link href="#">
              <Flyout1 className="h-4 w-4" />
            </Link>
          </div>
          <Link className="mt-[8px] mb-[16px] block" href={`/requests/${id}`}>
            <div className="flex items-center">
              <div className="text-op-black whitespace-nowrap">{title}</div>
              <Priority priority={priority} />
            </div>
            <p className="text-op-dark-gray leading-6">{description}</p>
          </Link>
          <div className="flex gap-4">
            <button
              onClick={handleUpvote}
              className="flex items-center space-x-1"
            >
              <SwmIconsOutlineArrowUpSmall3 className="h-6 w-6" />
              <div className="text-op-teal text-base leading-6 whitespace-nowrap">
                {getUpvotesText(upvotes)}
              </div>
            </button>
            <Link href="#" className="flex items-center space-x-1">
              <SwmIconsOutlineMessageCircle3 className="h-6 w-6" />
              <div className="text-op-teal text-base leading-6 whitespace-nowrap">
                {getCommentsText(comments)}
              </div>
            </Link>
          </div>
        </div>
      </div>
    );
  }
}
