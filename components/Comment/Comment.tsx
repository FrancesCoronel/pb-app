import UserImage from "@/components/UserImage/UserImage";
import { useProfile } from "@/hooks/useProfile";
import { timeAgo } from "@/lib/helpers";
import { Comments } from "@/types/comments";

export default function Comment(props: Comments) {
  const { user_id, created_at, likes, description } = props;
  const { loading, avatar_url, fullname } = useProfile(user_id);

  console.log(props);

  if (loading) return null;

  return (
    <div className="overlap-4">
      <p className="text-wrapper-7">{description}</p>
      <div className="element-likes-reply-wrapper">
        <div className="element-likes-reply">
          {likes} Likes&nbsp;&nbsp;&nbsp;&nbsp;Reply
        </div>
      </div>
      <div className="comment-meta">
        {avatar_url && <UserImage url={avatar_url} size={24} />}
        <div className="frame-2">
          <div className="text-wrapper-8">{fullname}</div>
          <p className="text-wrapper-5">{timeAgo(created_at)}</p>
        </div>
      </div>
    </div>
  );
}
