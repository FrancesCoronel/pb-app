import { supabase } from "@/lib/supabase";
import { NewRequest, RequestCategory, RequestPriority } from "@/types/requests";
import { User } from "@supabase/supabase-js";
import { useState } from "react";
import OpenAI from "openai";
import { getRandomNumber } from "@/lib/helpers";

interface Props {
  user: User;
}

export default function NewRequestForm(props: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<RequestCategory>("Transportation");
  const [priority, setPriority] = useState<RequestPriority>("Low");
  const [anonymous, setAnonymous] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    try {
      // save request to database
      const user_id = props.user.id;
      const requestData: NewRequest = {
        title,
        description,
        category,
        priority,
        user_id,
        anonymous,
        upvotes: getRandomNumber(),
        created_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from("requests")
        .insert([requestData])
        .select();

      // throw error if there is one
      if (error) {
        setSuccess(false);
        throw new Error(error.message);
      }

      // grab request id from response
      const requestId = data[0].id;

      if (!process.env.OPENAI_API_KEY) {
        throw new Error("The OPENAI_API_KEY is missing.");
      }

      const openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        dangerouslyAllowBrowser: true,
      });

      // generate expert feedback using OpenAI
      const promptOverview =
        "Participatory Budgeting is a democratic process where community members directly decide how to allocate a portion of a public budget. In this app called Community Mate, members submit requests, which other members can discuss, upvote, and prioritize. Upon tapping a request, a detailed view opens, where members can further deliberate and optionally suggest modifications. The most supported and feasible requests are then opened up for project proposals to be deliberated on.";
      const promptSpecific = `Given a request from a community member titled "${title}" with a description "${description}" with the cateegory of "${category}, provide expert feedback on the request as if you wanted the best for the community. Please answer in full sentences that will not take up more than 60 tokens.`;
      const prompt = promptOverview + promptSpecific;
      const response = await openai.completions.create({
        model: "text-davinci-003",
        prompt: prompt,
        max_tokens: 60,
      });

      const feedback = response.choices[0].text.trim();

      // Save expert feedback as a separate comment associated with the request item
      const { data: commentData, error: feedbackError } = await supabase
        .from("comments")
        .insert([
          {
            created_at: new Date(),
            request_id: requestId,
            user_id: "40b77d44-7ea3-46ac-8eaa-21be595705ee", // always predefined expert user
            description: feedback,
            likes: getRandomNumber(),
          },
        ]);

      console.log(commentData);

      if (feedbackError) {
        setSuccess(false);
        throw new Error(feedbackError.message);
      }

      // clear form and show success state to user
      if (!error) {
        setTitle("");
        setDescription("");
        setCategory("Transportation");
        setPriority("Low");
        setAnonymous(false);
        setSuccess(true);
        setError(null);
      }
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
        setSuccess(false);
      }
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      {success ? (
        <div className="mt-4 text-op-teal">Request submitted!</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col">
            <label className="mb-2 font-bold" htmlFor="title">
              Title:
            </label>
            <textarea
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="p-2 border rounded-md"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-bold" htmlFor="description">
              Description:
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="p-2 border rounded-md"
            ></textarea>
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-bold" htmlFor="category">
              Category:
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as RequestCategory)}
              required
              className="p-2 border rounded-md"
            >
              <option value="Transportation">Transportation</option>
              <option value="Leisure">Leisure</option>
              <option value="Public Health">Public Health</option>
              <option value="Environment & Green Initiatives">
                Environment & Green Initiatives
              </option>
              <option value="Education & Youth Programs">
                Education & Youth Programs
              </option>
              <option value="Community Development">
                Community Development
              </option>
              <option value="Safety & Security">Safety & Security</option>
              <option value="Arts & Culture">Arts & Culture</option>
              <option value="Economic & Business Support">
                Economic & Business Support
              </option>
              <option value="Technology & Infrastructure">
                Technology & Infrastructure
              </option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-bold" htmlFor="priority">
              Priority:
            </label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as RequestPriority)}
              required
              className="p-2 border rounded-md"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>{" "}
            </select>
          </div>

          {/* Anonymous checkbox */}
          <div className="flex items-center">
            <input
              id="anonymous"
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="anonymous">Anonymous</label>
          </div>

          <div>
            <button
              type="submit"
              className="px-4 py-2 bg-op-teal text-white rounded-md hover:bg-op-charcoal"
            >
              Submit request
            </button>
          </div>
        </form>
      )}
      {error && <div className="mt-4 text-red-500">Error: {error}</div>}
    </div>
  );
}
