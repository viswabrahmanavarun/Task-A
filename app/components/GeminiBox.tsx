"use client";

import { useState } from "react";

export default function GeminiBox() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      setResponse(data.text);
    } catch {
      setResponse("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md border p-4 space-y-3">
      <h3 className="font-semibold">Gemini AI</h3>

      <input
        type="text"
        placeholder="Ask Gemini something..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="w-full border px-2 py-1"
      />

      <button
        onClick={handleAsk}
        disabled={loading}
      >
        {loading ? "Loading..." : "Ask Gemini"}
      </button>

      {response && (
        <p>
          {response}
        </p>
      )}
    </div>
  );
}
