'use client';
import { useState } from "react";

export default function CreatePodcast() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [audioUrl, setAudioUrl] = useState("");

  const handleGenerate = async () => {
    if (!title || !text) {
      alert("Please enter both title and text!");
      return;
    }

    const audioRes = await fetch("/api/generateAudio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (!audioRes.ok) {
      alert("Error generating podcast audio!");
      return;
    }

    const blob = await audioRes.blob();
    setAudioUrl(URL.createObjectURL(blob));
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.heading}>🎧 Create Your Podcast</h2>

        <input
          style={styles.input}
          placeholder="Enter Podcast Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          style={styles.textarea}
          placeholder="Write your podcast script here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button style={styles.button} onClick={handleGenerate}>
          🎙️ Generate Podcast Audio
        </button>

        {audioUrl && (
          <div style={styles.preview}>
            <h3 style={styles.previewHeading}>🎤 Your Podcast:</h3>
            <audio
              controls
              src={audioUrl}
              style={styles.audioPlayer}
            />
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e0e7ff, #f8fafc)", // soft gradient background
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  },
  container: {
    width: "100%",
    maxWidth: "650px",
    background: "#ffffff",
    borderRadius: "16px",
    padding: "30px 40px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
  },
  heading: {
    textAlign: "center",
    color: "#1e293b",
    fontSize: "2rem",
    fontWeight: "700",
    marginBottom: "25px",
  },
  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "1rem",
    marginBottom: "15px",
    color: "#1e293b", // dark text
    backgroundColor: "#f8fafc",
  },
  textarea: {
    width: "100%",
    height: "140px",
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "1rem",
    marginBottom: "20px",
    color: "#1e293b", // dark text
    backgroundColor: "#f8fafc",
    resize: "none",
  },
  button: {
    width: "100%",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontSize: "1.1rem",
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    transition: "background 0.3s",
  },
  preview: {
    marginTop: "30px",
    textAlign: "center",
    background: "#f1f5f9",
    padding: "20px",
    borderRadius: "12px",
  },
  previewHeading: {
    color: "#0f172a",
    fontSize: "1.3rem",
    fontWeight: "600",
    marginBottom: "10px",
  },
  audioPlayer: {
    width: "100%",
    marginTop: "10px",
  },
};
