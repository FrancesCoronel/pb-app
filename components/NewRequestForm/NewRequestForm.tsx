import { NewRequest, RequestCategory, RequestPriority } from "@/types/requests";
import { useState } from "react";

export default function NewRequestForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<RequestCategory>("Transportation");
  const [priority, setPriority] = useState<RequestPriority>("Low");
  const [anonymous, setAnonymous] = useState(false);

  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    try {
      const data: NewRequest = {
        title,
        description,
        category,
        priority,
        anonymous,
        created_at: new Date().toISOString(),
      };
      const response = await fetch("/api/generate-feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Server Error");
      }

      setError(null);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      }
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col">
          <label className="mb-2 font-bold" htmlFor="title">
            Title:
          </label>
          <input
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
            <option value="Community Development">Community Development</option>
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
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Submit request
          </button>
        </div>
      </form>

      {error && <div className="mt-4 text-red-500">Error: {error}</div>}
    </div>
  );
}
