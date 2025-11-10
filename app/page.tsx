// @ts-nocheck
'use client';

export default function HomePage() {
  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #1e3a8a, #0ea5e9)", // blue gradient
      color: "#f8fafc",
      textAlign: "center",
      padding: "20px",
    },
    title: {
      fontSize: "2.8rem",
      fontWeight: "700",
      marginBottom: "15px",
    },
    subtitle: {
      fontSize: "1.2rem",
      color: "#e2e8f0",
      maxWidth: "600px",
      lineHeight: "1.6",
    },
    button: {
      marginTop: "30px",
      padding: "12px 24px",
      backgroundColor: "#38bdf8",
      color: "#0f172a",
      border: "none",
      borderRadius: "8px",
      fontSize: "1.1rem",
      cursor: "pointer",
      fontWeight: "600",
      transition: "all 0.3s ease",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎙️ PodAI — Smart Podcast Creator</h1>
      <p style={styles.subtitle}>
        Turn your written ideas into professional-sounding podcasts in seconds.
        Simple, fast, and AI-powered.
      </p>
      <a href="/dashboard/create">
        <button style={styles.button}>Start Creating →</button>
      </a>
    </div>
  );
}
