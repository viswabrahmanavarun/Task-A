"use client";

import { useState } from "react";

export default function GeminiBox() {
  const [prompt, setPrompt] = useState<string>("");
  const [response, setResponse] = useState<string>("");

  const handleAsk = async () => {
    // Gemini API placeholder
    setResponse(`Gemini response for: "${prompt}"`);
  };

  return (
    <div className="w-full max-w-md p-6 border rounded-xl space-y-4">
      <h3 className="text-lg font-semibold">Gemini AI</h3>

      <input
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ask Gemini something..."
        className="w-full border rounded px-3 py-2"
      />

      <button
        onClick={handleAsk}
        className="px-4 py-2 bg-black text-white rounded"
      >
        Ask Gemini
      </button>

      {response && (
        <p className="text-sm text-gray-700">
          {response}
        </p>
      )}
    </div>
  );
}
