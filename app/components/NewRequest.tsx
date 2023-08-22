import { useState } from "react";

function NewRequest() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleNewRequest = async () => {
    setIsLoading(true);
    try {
      // const response = await axios.post("/api/generateFeedback", {
      //   title,
      //   description,
      // });
      // setFeedback(response.data.feedback);
      console.log({ title });
      console.log({ description });
    } catch (error) {
      console.error("Failed to submit request:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
      ></textarea>
      <button onClick={handleNewRequest} disabled={isLoading}>
        Submit Request
      </button>
      {feedback && <div>Expert Feedback: {feedback}</div>}
    </div>
  );
}

export default NewRequest;
