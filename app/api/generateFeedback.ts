// pages/api/generateFeedback.ts

import { NextApiRequest, NextApiResponse } from "next";
const OpenAIApi = require("openai");
const { createClient } = require("@supabase/supabase-js");

const openai = new OpenAIApi({
  key: process.env.OPENAI_API_KEY,
});

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { title, description } = req.body;

  try {
    // Save the user's request to Supabase
    const { data: requestData, error: requestError } = await supabase
      .from("requests")
      .insert([
        {
          title,
          description,
        },
      ]);

    if (requestError) throw requestError;

    const requestId = requestData[0].id;

    // Generate expert feedback using OpenAI
    const prompt = `Given a request titled "${title}" with a description "${description}", provide expert feedback:`;
    const response = await openai.complete({
      engine: "davinci",
      prompt: prompt,
      max_tokens: 150,
    });

    const feedback = response.data.choices[0].text.trim();

    // Save expert feedback as a separate comment associated with the request item
    const { error: feedbackError } = await supabase.from("comments").insert([
      {
        request_id: requestId,
        user: "Expert",
        comment: feedback,
        dateCreated: new Date(),
        upvotes: 0,
      },
    ]);

    if (feedbackError) throw feedbackError;

    res.status(200).json({ feedback });
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ error: error.message });
    }
  }
}
