// app/page.js
import Link from "next/link";

export default function HomePage() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎙️ PodAI — Smart Podcast Creator</h1>
      <p style={styles.subtitle}>
        Turn your written content into a professional-sounding podcast with AI voices and auto-generated cover art.
      </p>
      <Link href="/dashboard/create" style={styles.button}>
        Get Started
      </Link>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white",
    textAlign: "center",
    padding: "20px",
  },
  title: {
    fontSize: "2.8rem",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  subtitle: {
    fontSize: "1.2rem",
    maxWidth: "700px",
    marginBottom: "40px",
    color: "#cbd5e1",
  },
  button: {
    backgroundColor: "#3b82f6",
    padding: "12px 28px",
    borderRadius: "8px",
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "1.1rem",
  },
};
