import { NewRequest } from "@/types/requests";
import { createServerActionClient } from "@supabase/auth-helpers-nextjs";
import { NextApiRequest, NextApiResponse } from "next";
import { cookies } from "next/headers";
const OpenAIApi = require("openai");
const { createClient } = require("@supabase/supabase-js");

const openai = new OpenAIApi({
  key: process.env.OPENAI_API_KEY,
});

// const supabase = createClient(
//   process.env.SUPABASE_URL,
//   process.env.SUPABASE_ANON_KEY
// );

const supabase = createServerActionClient({ cookies });

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { title, description, category, priority, anonymous, created_at } =
    req.body as NewRequest;

  if (!req.body) {
    return res.status(400).json({ error: "Request body is missing." });
  }

  try {
    // get user id from supabase
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const user_id = user?.id;

    // Save the user's request to Supabase
    const { data: requestData, error: requestError } = await supabase
      .from("requests")
      .insert([
        {
          title,
          description,
          user_id,
          category,
          created_at,
          priority,
          anonymous,
        },
      ]);

    if (requestError) throw requestError;
    else {
      const requestId = requestData[0].id;

      // Generate expert feedback using OpenAI
      const promptOverview =
        "Participatory Budgeting is a democratic process where community members directly decide how to allocate a portion of a public budget. In this app called Community Mate, members submit requests, which other members can discuss, upvote, and prioritize. Upon tapping a request, a detailed view opens, where members can further deliberate and optionally suggest modifications. The most supported and feasible requests are then opened up for project proposals to be deliberated on.";
      const promptSpecific = `Given a request from a community member titled "${title}" with a description "${description}", provide expert feedback on the request as if you wanted the best for the community.`;
      const prompt = promptOverview + promptSpecific;
      const response = await openai.complete({
        engine: "davinci",
        prompt: prompt,
        max_tokens: 150,
      });

      const feedback = response.data.choices[0].text.trim();

      // Save expert feedback as a separate comment associated with the request item
      const { error: feedbackError } = await supabase.from("comments").insert([
        {
          created_at: new Date(),
          request_id: requestId,
          user_id: "Expert", // TODO: Replace with actual user ID
          description: feedback,
          likes: 0,
        },
      ]);

      if (feedbackError) throw feedbackError;

      res.status(200).json({ feedback });
    }
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ error: error.message });
    }
  }
}
