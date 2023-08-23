import React from "react";
import { ArrowUp } from "../../icons/ArrowUp";
import { Comment } from "../../icons/Comment";
import { Share } from "../../icons/Share";
import { SwmIconsDuotoneArrowLeft } from "../../icons/SwmIconsDuotoneArrowLeft";
import { SwmIconsOutlineEdit2 } from "../../icons/SwmIconsOutlineEdit2";
import "./style.css";
import Image from "next/image";

export const RequestDetail = () => {
  return (
    <div className="request-detail">
      <div className="div">
        <div className="overlap">
          <div className="suggest">
            <SwmIconsOutlineEdit2 className="icon-instance-node" />
            <div className="text-wrapper">Suggest</div>
          </div>
          <SwmIconsDuotoneArrowLeft className="back-arrow" />
          <div className="request">
            <div className="request-title">
              <div className="text-wrapper-2">Coast-to-coast transport</div>
              <div className="frame">
                <div className="text-wrapper-3">High</div>
              </div>
            </div>
            <p className="p">
              We need a reliable transportation system from one coast to the
              other. Every time I need to visit family on the other side of the
              island it takes FOREVER. We’re in 2023. We should have this by
              now.
            </p>
            <div className="request-meta">
              <Image
                className="icon-instance-node"
                alt="Mask group"
                src="/img/mask-group-1.png"
              />
              <div className="frame-2">
                <div className="text-wrapper-4">Beatrice F.</div>
                <div className="text-wrapper-5">5 days • Transportation</div>I
              </div>
            </div>
          </div>
        </div>
        <div className="overlap-group">
          <p className="element-upvotes">
            <span className="span">133</span>
            <span className="text-wrapper-6"> upvotes</span>
          </p>
          <p className="element-comments">
            <span className="span">24</span>
            <span className="text-wrapper-6"> comments</span>
          </p>
        </div>
        <div className="overlap-2">
          <div className="comment-2">
            <Comment className="icon-instance-node" />
            <div className="text-wrapper">Comment</div>
          </div>
          <div className="share-2">
            <Share className="icon-instance-node" />
            <div className="text-wrapper">Share</div>
          </div>
          <div className="upvote">
            <ArrowUp className="icon-instance-node" />
            <div className="text-wrapper">Upvote</div>
          </div>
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
              />
              <div className="frame-2">
                <div className="text-wrapper-8">Sukie K.</div>
                <div className="text-wrapper-5">3 days</div>I
              </div>
            </div>
          </div>
        </div>
        <div className="comment-text-field">
          <div className="overlap-3">
            <div className="text-field" />
            <div className="text-wrapper-9">Write a comment</div>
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
              />
              <div className="frame-2">
                <div className="text-wrapper-8">Fernando H.</div>
                <p className="text-wrapper-5">
                  Just now • Transportation Council Member
                </p>
                iI
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
