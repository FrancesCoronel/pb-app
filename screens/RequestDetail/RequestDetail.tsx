import Comment from "@/components/Comment/Comment";
import UserImage from "@/components/UserImage/UserImage";
import { useComments } from "@/hooks/useComments";
import { useProfile } from "@/hooks/useProfile";
import { ArrowUp } from "@/icons/ArrowUp";
import { CommentIcon } from "@/icons/CommentIcon";
import { Share } from "@/icons/Share";
import { SwmIconsDuotoneArrowLeft } from "@/icons/SwmIconsDuotoneArrowLeft";
import { SwmIconsOutlineEdit2 } from "@/icons/SwmIconsOutlineEdit2";
import {
  getCommentsText,
  getName,
  getRandomNumber,
  getUpvotesText,
  timeAgo,
} from "@/lib/helpers";
import { supabase } from "@/lib/supabase";
import { NewComment } from "@/types/comments";
import { ExistingRequest } from "@/types/requests";
import Link from "next/link";
import { useState } from "react";
import "./style.css";
import Priority from "@/components/Priority/Priority";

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

  const { loading: profileLoading, avatar_url, fullname } = useProfile(user_id);
  const { loading: commentsLoading, comments: rawComments } = useComments(id);

  const [comment, setComment] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function createComment() {
    if (!comment) {
      setError("Please enter a comment.");
      return;
    }

    try {
      // save comment to database
      const commentData: NewComment = {
        description: comment,
        request_id: id,
        user_id,
        likes: getRandomNumber(),
        created_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from("comments")
        .insert([commentData])
        .select();

      if (!error) {
        setComment("");
        setSuccess(true);
        setError(null);
      }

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

  async function handleUpvote() {
    try {
      // save comment to database
      const { data, error } = await supabase
        .from("requests")
        .update({ upvotes: upvotes + 1 })
        .eq("id", id)
        .select();

      if (error) {
        throw new Error(error.message);
      }
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
        setSuccess(false);
      }
    }
  }

  if (profileLoading && commentsLoading) {
    // return loading spinner in tailwind
    return (
      <div className="bg-white shadow-sm relative">
        <div className="w-full p-[16px]">Loading request...</div>
      </div>
    );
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
                <Priority priority={priority} />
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
            <span className="span">{getCommentsText(rawComments)}</span>
          </p>
        </div>
        <div className="overlap-2">
          <Link className="comment-2" href="#">
            <CommentIcon className="icon-instance-node" />
            <div className="text-wrapper">Comment</div>
          </Link>
          <Link className="share-2" href="#">
            <Share className="icon-instance-node" />
            <div className="text-wrapper">Share</div>
          </Link>
          <button className="upvote" onClick={handleUpvote}>
            <ArrowUp className="icon-instance-node" />
            <div className="text-wrapper">Upvote</div>
          </button>
        </div>
        {rawComments && (
          <div className="overlap-wrapper">
            {rawComments.map((comment) => (
              <Comment {...comment} key={comment.id} />
            ))}
          </div>
        )}
        <div className="comment-text-field">
          <div className="overlap-3 mb-4">
            {/* update request with comment */}
            <textarea
              minLength={15}
              className="text-field"
              placeholder="Write a comment"
              onChange={(e) => setComment(e.target.value)}
            />
            <button
              className="comment-button bg-op-teal rounded text-white text-sm"
              onClick={createComment}
            >
              Comment
            </button>
            {success && (
              <div className="mt-4 text-op-teal">Comment submitted!</div>
            )}
            {error && <div className="mt-4 text-red-500">{error}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
