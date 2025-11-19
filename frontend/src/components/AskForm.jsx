import React, { useState } from "react";
import axios from "axios";
import { FiSend, FiSearch, FiLink } from "react-icons/fi";

export default function AskForm() {
  const [q, setQ] = useState("");
  const [ans, setAns] = useState(null);
  const [refs, setRefs] = useState([]);
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setAns(null);
    setRefs([]);

    try {
      const r = await axios.post("http://localhost:5000/api/ask", {
        question: q,
      });

      setAns(r.data.answer || JSON.stringify(r.data));
      setRefs(r.data.references || []);
    } catch (err) {
      setAns("❌ " + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        maxWidth: "650px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <form
        onSubmit={submit}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            background: "#f1f1f1",
            padding: "10px 14px",
            borderRadius: "8px",
          }}
        >
          <FiSearch size={20} color="#777" style={{ marginRight: 8 }} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ask something about the scraped page..."
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: "15px",
              background: "transparent",
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: "#4F46E5",
            color: "white",
            padding: "10px 16px",
            fontSize: "15px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            opacity: loading ? 0.6 : 1,
          }}
        >
          <FiSend size={16} />
          {loading ? "Loading..." : "Ask"}
        </button>
      </form>

      {/* Answer Card */}
      {ans && (
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            marginTop: "20px",
          }}
        >
          <h3 style={{ marginBottom: 10, fontSize: "20px" }}>🧠 Answer</h3>

          <div
            style={{
              whiteSpace: "pre-wrap",
              background: "#f7f7ff",
              border: "1px solid #e6e6ff",
              padding: "14px",
              borderRadius: "8px",
              lineHeight: 1.6,
            }}
          >
            {ans}
          </div>

          {refs.length > 0 && (
            <>
              <h4 style={{ marginTop: 20, marginBottom: 10, fontSize: "18px" }}>
                🔗 References
              </h4>

              <ul style={{ paddingLeft: "20px" }}>
                {refs.map((r, i) => (
                  <li key={i} style={{ marginBottom: 6 }}>
                    <FiLink size={14} style={{ marginRight: 6 }} />
                    <a
                      href={r.url || r}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "#4F46E5", textDecoration: "none" }}
                    >
                      {r.url || r}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
