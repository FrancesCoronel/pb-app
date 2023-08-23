import { useProfile } from "@/hooks/useProfile";
import { ArrowUp } from "@/icons/ArrowUp";
import { Comment } from "@/icons/Comment";
import { Share } from "@/icons/Share";
import { SwmIconsDuotoneArrowLeft } from "@/icons/SwmIconsDuotoneArrowLeft";
import { SwmIconsOutlineEdit2 } from "@/icons/SwmIconsOutlineEdit2";
import {
  getCommentsText,
  getName,
  getUpvotesText,
  timeAgo,
} from "@/lib/helpers";
import { ExistingRequest } from "@/types/requests";
import Image from "next/image";
import Link from "next/link";
import "./style.css";
import UserImage from "@/components/UserImage/UserImage";
import { supabase } from "@/lib/supabase";
import { useState } from "react";
import { NewComment } from "@/types/comments";

interface Props {
  request: ExistingRequest;
}

export default function RequestDetail(props: Props) {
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

  if (loading) {
    // return loading spinner in tailwind
    return (
      <div className="bg-white shadow-sm relative">
        <div className="w-full p-[16px]">Loading request...</div>
      </div>
    );
  }

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleComment(event: React.ChangeEvent<HTMLTextAreaElement>) {
    event.preventDefault();

    console.log(event.target.value);

    try {
      // save comment to database
      const commentData: NewComment = {
        description: event.target.value,
        request_id: id,
        user_id,
        likes: Math.random() * 100,
        created_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from("comments")
        .insert([commentData])
        .select();

      // throw error if there is one
      if (error) {
        setSuccess(false);
        throw new Error(error.message);
      }
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
        setSuccess(false);
      }
    }
  }

  return (
    <div className="request-detail" key={id}>
      <div className="div">
        <div className="overlap">
          <Link href="/" className="z-20 absolute">
            <SwmIconsDuotoneArrowLeft className="back-arrow" />
          </Link>
          <Link className="suggest" href="#">
            <SwmIconsOutlineEdit2 className="icon-instance-node" />
            <div className="text-wrapper">Suggest</div>
          </Link>
          <div className="request">
            <div className="request-title">
              <div className="text-wrapper-2">{title}</div>
              <div className="frame">
                <div className="text-wrapper-3">{priority}</div>
              </div>
            </div>
            <p className="p">{description}</p>
            <div className="request-meta">
              {!anonymous && avatar_url && (
                <UserImage url={avatar_url} size={24} />
              )}
              <div className="frame-2">
                <div className="text-wrapper-4">
                  {fullname && getName(fullname, anonymous)}
                </div>
                <div className="text-wrapper-5">
                  {timeAgo(created_at)} • {category}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="overlap-group">
          <p className="element-upvotes">
            <span className="span">{getUpvotesText(upvotes)}</span>
          </p>
          <p className="element-comments">
            <span className="span">{getCommentsText(comments)}</span>
          </p>
        </div>
        <div className="overlap-2">
          <Link className="comment-2" href="#">
            <Comment className="icon-instance-node" />
            <div className="text-wrapper">Comment</div>
          </Link>
          <Link className="share-2" href="#">
            <Share className="icon-instance-node" />
            <div className="text-wrapper">Share</div>
          </Link>
          <Link className="upvote" href="#">
            <ArrowUp className="icon-instance-node" />
            <div className="text-wrapper">Upvote</div>
          </Link>
        </div>
        <div className="overlap-group-wrapper">
          <div className="overlap-group-2">
            <p className="text-wrapper-7">YES. Thank you for suggesting!</p>
            <div className="likes-reply">
              <div className="element-likes-reply">
                8 Likes&nbsp;&nbsp;&nbsp;&nbsp;Reply
              </div>
            </div>
            <div className="comment-meta">
              <Image
                className="icon-instance-node"
                alt="Mask group"
                src="/img/mask-group-2.png"
                width="24"
                height="24"
              />
              <div className="frame-2">
                <div className="text-wrapper-8">Sukie K.</div>
                <div className="text-wrapper-5">3 days</div>I
              </div>
            </div>
          </div>
        </div>
        <div className="comment-text-field">
          {success && (
            <div className="mt-4 text-op-teal">Comment submitted!</div>
          )}
          {error && <div className="mt-4 text-red-500">{error}</div>}
          <div className="overlap-3">
            {/* update request with comment */}
            <textarea
              className="text-field"
              placeholder="Write a comment"
              onChange={handleComment}
            />
          </div>
        </div>
        <div className="overlap-wrapper">
          <div className="overlap-4">
            <p className="text-wrapper-7">
              Yep, I agree with this. Not just for personal reasons, but I know
              that my coop would benefit from a way to transport lumber from one
              side of the island to the other.
            </p>
            <div className="element-likes-reply-wrapper">
              <div className="element-likes-reply">
                4 Likes&nbsp;&nbsp;&nbsp;&nbsp;Reply
              </div>
            </div>
            <div className="comment-meta">
              <Image
                className="icon-instance-node"
                alt="Mask group"
                src="/img/mask-group-3.png"
                width="24"
                height="24"
              />
              <div className="frame-2">
                <div className="text-wrapper-8">Fernando H.</div>
                <p className="text-wrapper-5">
                  Just now • Transportation Council Member
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
