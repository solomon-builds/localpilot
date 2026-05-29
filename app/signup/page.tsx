"use client";

import { useState } from "react";
import Link from "next/link";

const COLORS = {
  bg: "#fffefb",
  text: "#201515",
  body: "#36342e",
  muted: "#939084",
  border: "#c5c0b1",
  surface: "#eceae3",
  accent: "#ff4f00",
};

export default function SignupPage() {
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    email: "",
    phone: "",
    businessType: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    border: `1px solid ${COLORS.border}`,
    borderRadius: "6px",
    fontSize: "15px",
    background: COLORS.bg,
    color: COLORS.text,
    outline: "none",
    boxSizing: "border-box" as const,
    fontFamily: "inherit",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: 500,
    color: COLORS.body,
    marginBottom: "6px",
  };

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
      {/* Nav */}
      <nav style={{
        background: COLORS.bg,
        borderBottom: `1px solid ${COLORS.border}`,
        padding: "0 40px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <Link href="/" style={{ fontWeight: 700, fontSize: "20px", color: COLORS.text, textDecoration: "none", letterSpacing: "-0.5px" }}>
          LocalPilot
        </Link>
      </nav>

      <div style={{ maxWidth: "520px", margin: "0 auto", padding: "60px 24px" }}>
        <div style={{ marginBottom: "40px" }}>
          <h1 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-1px", margin: "0 0 10px", color: COLORS.text }}>
            Start your free trial
          </h1>
          <p style={{ color: COLORS.muted, fontSize: "15px", margin: 0 }}>
            14 days free. No credit card required. Cancel anytime.
          </p>
        </div>

        <div style={{
          border: `1px solid ${COLORS.border}`,
          borderRadius: "12px",
          padding: "40px",
          background: COLORS.bg,
        }}>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div>
              <label style={labelStyle}>Business Name</label>
              <input
                name="businessName"
                value={form.businessName}
                onChange={handleChange}
                placeholder="Acme Plumbing Co."
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Your Name</label>
              <input
                name="ownerName"
                value={form.ownerName}
                onChange={handleChange}
                placeholder="John Smith"
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Email</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@acmeplumbing.com"
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Phone</label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Business Type</label>
              <select
                name="businessType"
                value={form.businessType}
                onChange={handleChange}
                required
                style={{ ...inputStyle, appearance: "none" as const }}
              >
                <option value="">Select your industry...</option>
                <option value="Plumber">Plumber</option>
                <option value="HVAC">HVAC</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Landscaping">Landscaping</option>
                <option value="Salon">Salon</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {error && (
              <div style={{
                background: "#fff0ed",
                border: `1px solid #ffd0c0`,
                borderRadius: "6px",
                padding: "12px 16px",
                fontSize: "14px",
                color: "#c0392b",
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "#ff8c5c" : COLORS.accent,
                color: "#fff",
                padding: "14px 24px",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: 700,
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "inherit",
                marginTop: "4px",
              }}
            >
              {loading ? "Redirecting to checkout..." : "Start Free 14-Day Trial →"}
            </button>

            <p style={{ fontSize: "13px", color: COLORS.muted, textAlign: "center", margin: 0 }}>
              By continuing, you agree to our{" "}
              <a href="#" style={{ color: COLORS.body, textDecoration: "underline" }}>Terms</a> and{" "}
              <a href="#" style={{ color: COLORS.body, textDecoration: "underline" }}>Privacy Policy</a>.
            </p>
          </form>
        </div>

        <p style={{ textAlign: "center", fontSize: "14px", color: COLORS.muted, marginTop: "24px" }}>
          Already have an account? <a href="#" style={{ color: COLORS.accent, textDecoration: "none", fontWeight: 500 }}>Sign in</a>
        </p>
      </div>
    </div>
  );
}
