import { Comments } from "@/types/comments";

export const getName = (fullname: string, anonymous: boolean) => {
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

  return fullName;
};

// convert created at date to time ago
export const timeAgo = (date: string) => {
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

// get comments text
export const getCommentsText = (comments: Comments[]) => {
  // get number of comments
  const numComments = comments ? comments.length : 0;
  // get text depending on number of comments
  const numCommentsText =
    numComments > 1 || numComments === 0 ? "comments" : "comment";

  return `${numComments} ${numCommentsText}`;
};

// get upvotes text
export const getUpvotesText = (upvotes: number) => {
  // get text depending on number of upvotes
  const numUpvotes = upvotes ? upvotes : 0;
  const numUpvotesText = upvotes > 1 || numUpvotes === 0 ? "upvotes" : "upvote";
  return `${numUpvotes} ${numUpvotesText}`;
};

// get random number
export const getRandomNumber = () => {
  return Math.floor(Math.random() * 100);
};
