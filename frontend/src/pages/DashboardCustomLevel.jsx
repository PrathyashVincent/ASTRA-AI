import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Dashboard.css";

export default function DashboardCustomLevel() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();
    setError("");

    if (!file) {
      setError("Please choose a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await fetch("http://127.0.0.1:8000/api/custom/prepare/", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to prepare custom lesson.");
      }

      const { document_id, content } = data;

      navigate("/lesson", {
        state: {
          topic: "Custom",
          level: 0,
          customDocumentId: document_id,
          customContent: content,
        },
      });
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="custom-level-wrap">
      <h2>📄 Custom Level (Upload your file)</h2>

      <form className="custom-upload-form" onSubmit={handleUpload}>
        <input
          className="custom-upload-input"
          type="file"
          accept=".txt,.md,.py,text/plain"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />

        <button className="custom-upload-btn" type="submit" disabled={loading}>
          {loading ? "Processing..." : "Upload & Generate"}
        </button>
      </form>

      {loading && (
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <div className="spinner"></div>
          <p style={{ marginTop: 10, color: "#374151" }}>
            Cleaning document & generating lesson/quiz...
          </p>
        </div>
      )}

      {error && (
        <div className="error-message" style={{ marginTop: 16 }}>
          <h2>❌ {error}</h2>
        </div>
      )}
    </div>
  );
}

