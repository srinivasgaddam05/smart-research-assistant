import React, { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const backendUrl = "http://127.0.0.1:8000"; // FastAPI backend

  // Handle file upload
  const handleUpload = async () => {
    if (!file) return alert("Please choose a PDF first");
    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const res = await axios.post(`${backendUrl}/upload/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(`Uploaded: ${res.data.info}`);
    } catch (err) {
      alert("Upload failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle asking question
  const handleAsk = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      setLoading(true);
      const res = await axios.get(`${backendUrl}/ask/`, {
        params: { query: input, top_k: 3 },
      });

      const botMsg = {
        role: "assistant",
        content: res.data.answer || "No answer returned.",
        sources: res.data.sources || [],
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const botMsg = {
        role: "assistant",
        content: "⚠️ Error: Could not fetch answer. " + err.message,
        sources: [],
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">📚 Smart Research Assistant</h1>

      {/* Upload section */}
      <div className="flex gap-2 mb-6">
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="bg-gray-800 p-2 rounded"
        />
        <button
          onClick={handleUpload}
          className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-500"
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload PDF"}
        </button>
      </div>

      {/* Chat section */}
      <div className="w-full max-w-2xl bg-gray-800 p-4 rounded shadow-lg flex flex-col flex-1">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.map((msg, idx) => (
            <div key={idx} className="space-y-1">
              <div
                className={`p-3 rounded-lg ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white self-end ml-auto"
                    : "bg-gray-700 text-gray-100 self-start"
                }`}
              >
                {msg.content}
              </div>

              {/* Show sources if available */}
              {msg.sources && msg.sources.length > 0 && (
                <div className="text-sm text-gray-400">
                  📖 Sources: {msg.sources.join(", ")}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input box */}
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAsk()}
            placeholder="Ask a question..."
            className="flex-1 p-2 rounded bg-gray-700 text-white"
          />
          <button
            onClick={handleAsk}
            className="bg-green-600 px-4 py-2 rounded hover:bg-green-500"
            disabled={loading}
          >
            {loading ? "Thinking..." : "Ask"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
