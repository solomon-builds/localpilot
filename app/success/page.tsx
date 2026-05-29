import Link from "next/link";

export default function SuccessPage() {
  return (
    <div style={{
      background: "#fffefb",
      minHeight: "100vh",
      fontFamily: "'Inter', sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Nav */}
      <nav style={{
        background: "#fffefb",
        borderBottom: "1px solid #c5c0b1",
        padding: "0 40px",
        height: "64px",
        display: "flex",
        alignItems: "center",
      }}>
        <Link href="/" style={{ fontWeight: 700, fontSize: "20px", color: "#201515", textDecoration: "none", letterSpacing: "-0.5px" }}>
          LocalPilot
        </Link>
      </nav>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 24px" }}>
        <div style={{ textAlign: "center", maxWidth: "480px" }}>
          <div style={{
            width: "72px", height: "72px",
            borderRadius: "50%",
            background: "#fff4ef",
            border: "2px solid #ff4f00",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "32px",
            margin: "0 auto 32px",
          }}>
            ✓
          </div>
          <h1 style={{
            fontSize: "40px", fontWeight: 800, letterSpacing: "-1.5px",
            color: "#201515", margin: "0 0 16px", lineHeight: 1.1,
          }}>
            You&apos;re in.
          </h1>
          <p style={{ fontSize: "20px", color: "#36342e", lineHeight: 1.6, margin: "0 0 8px" }}>
            Check your email.
          </p>
          <p style={{ fontSize: "15px", color: "#939084", margin: "0 0 40px", lineHeight: 1.6 }}>
            We&apos;ve sent you a confirmation with everything you need to get started. Both tools will be ready to configure within minutes.
          </p>
          <Link href="/" style={{
            display: "inline-block",
            background: "transparent",
            color: "#201515",
            padding: "12px 28px",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: 500,
            textDecoration: "none",
            border: "1px solid #c5c0b1",
          }}>
            ← Back to LocalPilot
          </Link>
        </div>
      </div>
    </div>
  );
}
