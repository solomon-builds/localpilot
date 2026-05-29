"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const COLORS = {
  bg: "#fffefb",
  text: "#201515",
  body: "#36342e",
  muted: "#939084",
  border: "#c5c0b1",
  surface: "#eceae3",
  accent: "#ff4f00",
};

export default function Home() {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisibleSections(new Set(sectionRefs.current.map((_, i) => i)));
      return;
    }
    const observers = sectionRefs.current.map((ref, i) => {
      if (!ref) return null;
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setVisibleSections(prev => new Set([...prev, i]));
      }, { threshold: 0.12 });
      obs.observe(ref);
      return obs;
    });
    return () => observers.forEach(obs => obs?.disconnect());
  }, []);

  return (
    <div style={{ background: COLORS.bg, color: COLORS.text, fontFamily: "'Inter', sans-serif", minHeight: "100vh" }}>
      {/* NAV */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        background: COLORS.bg,
        borderBottom: `1px solid ${COLORS.border}`,
        padding: "0 40px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <span style={{ fontWeight: 700, fontSize: "20px", color: COLORS.text, letterSpacing: "-0.5px" }}>
          LocalPilot
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          <a href="#how-it-works" style={{ color: COLORS.body, textDecoration: "none", fontSize: "15px" }}>How It Works</a>
          <a href="#pricing" style={{ color: COLORS.body, textDecoration: "none", fontSize: "15px" }}>Pricing</a>
          <Link href="/signup" style={{
            background: COLORS.accent,
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "6px",
            fontSize: "15px",
            fontWeight: 600,
            textDecoration: "none",
            border: "none",
          }}>
            Start Free Trial
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "80px 40px 60px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "80px",
        alignItems: "center",
      }}>
        <div className="animate-hero">
          <div style={{
            display: "inline-block",
            background: COLORS.surface,
            border: `1px solid ${COLORS.border}`,
            borderRadius: "4px",
            padding: "4px 12px",
            fontSize: "13px",
            color: COLORS.muted,
            fontWeight: 500,
            marginBottom: "24px",
          }}>
            Bundle — 2 tools, 1 subscription
          </div>
          <h1 style={{
            fontSize: "48px",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-1.5px",
            color: COLORS.text,
            margin: "0 0 24px",
          }} className="animate-hero animate-hero-delay-1">
            The complete SMS toolkit for local businesses.
          </h1>
          <p style={{
            fontSize: "19px",
            color: COLORS.body,
            lineHeight: 1.6,
            margin: "0 0 36px",
          }} className="animate-hero animate-hero-delay-2">
            One subscription. Two tools. Never miss a call — and bring back every client who drifted.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }} className="animate-hero animate-hero-delay-3">
            <Link href="/signup" style={{
              background: COLORS.accent,
              color: "#fff",
              padding: "14px 28px",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: 600,
              textDecoration: "none",
              border: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }} className="btn-lift">
              Start Free Trial →
            </Link>
            <a href="#how-it-works" style={{
              background: "transparent",
              color: COLORS.text,
              padding: "14px 28px",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: 500,
              textDecoration: "none",
              border: `1px solid ${COLORS.border}`,
              display: "inline-flex",
              alignItems: "center",
            }}>
              See how it works
            </a>
          </div>
        </div>

        {/* Pricing Comparison Visual */}
        <div style={{
          border: `1px solid ${COLORS.border}`,
          borderRadius: "12px",
          overflow: "hidden",
          background: COLORS.bg,
        }}>
          <div style={{ padding: "24px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.surface }}>
            <div style={{ fontSize: "13px", color: COLORS.muted, fontWeight: 500, marginBottom: "4px" }}>WITHOUT BUNDLE</div>
            <div style={{ fontSize: "15px", color: COLORS.body }}>If bought separately</div>
          </div>
          <div style={{ padding: "20px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: "15px" }}>MissedCallText</div>
              <div style={{ fontSize: "13px", color: COLORS.muted }}>Auto-SMS for missed calls</div>
            </div>
            <div style={{ fontWeight: 700, fontSize: "18px" }}>$97<span style={{ fontSize: "13px", fontWeight: 400, color: COLORS.muted }}>/mo</span></div>
          </div>
          <div style={{ padding: "20px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: "15px" }}>ReactivateHQ</div>
              <div style={{ fontSize: "13px", color: COLORS.muted }}>Win back dormant clients</div>
            </div>
            <div style={{ fontWeight: 700, fontSize: "18px" }}>$149<span style={{ fontSize: "13px", fontWeight: 400, color: COLORS.muted }}>/mo</span></div>
          </div>
          <div style={{ padding: "20px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", background: COLORS.surface }}>
            <div style={{ fontWeight: 600, fontSize: "15px", color: COLORS.muted }}>Total</div>
            <div style={{ fontWeight: 700, fontSize: "18px", textDecoration: "line-through", color: COLORS.muted }}>$246/mo</div>
          </div>
          <div style={{ padding: "24px", background: "#fff8f4", border: `2px solid ${COLORS.accent}`, margin: "-1px", borderRadius: "0 0 12px 12px" }}>
            <div style={{ fontSize: "13px", color: COLORS.accent, fontWeight: 600, marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>LocalPilot Bundle</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 700, fontSize: "28px", color: COLORS.accent }}>$199<span style={{ fontSize: "15px", fontWeight: 400, color: COLORS.muted }}>/mo</span></div>
              <div style={{
                background: COLORS.accent,
                color: "#fff",
                padding: "4px 12px",
                borderRadius: "4px",
                fontSize: "13px",
                fontWeight: 700,
              }} className="animate-pulse-savings">
                Save $47/mo
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{
        borderTop: `1px solid ${COLORS.border}`,
        borderBottom: `1px solid ${COLORS.border}`,
        background: COLORS.bg,
      }}>
        <div style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 40px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
        }} ref={(el) => { sectionRefs.current[0] = el; }}>
          {[
            { number: "$47", label: "saved per month" },
            { number: "2", label: "tools in 1 subscription" },
            { number: "14-day", label: "free trial" },
          ].map((stat, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1} ${visibleSections.has(0) ? 'visible' : ''}`} style={{
              padding: "36px 40px",
              borderRight: i < 2 ? `1px solid ${COLORS.border}` : "none",
              textAlign: "center",
            }}>
              <div style={{ fontSize: "40px", fontWeight: 700, color: COLORS.text, lineHeight: 1 }}>{stat.number}</div>
              <div style={{ fontSize: "15px", color: COLORS.muted, marginTop: "8px" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 40px" }}
        ref={(el) => { sectionRefs.current[1] = el; }}>
        <div className={`reveal ${visibleSections.has(1) ? 'visible' : ''}`} style={{ marginBottom: "56px" }}>
          <div style={{ fontSize: "13px", color: COLORS.muted, fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "12px" }}>What's Included</div>
          <h2 style={{ fontSize: "36px", fontWeight: 700, letterSpacing: "-1px", margin: 0, lineHeight: 1.2 }}>Two tools that work together.</h2>
        </div>
        <div className={`reveal reveal-delay-1 ${visibleSections.has(1) ? 'visible' : ''}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
          {/* MissedCallText */}
          <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: "12px", padding: "40px", background: COLORS.bg }}>
            <div style={{
              width: "48px", height: "48px", borderRadius: "10px",
              background: "#fff4ef",
              border: `1px solid #ffd0be`,
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: "24px", fontSize: "24px"
            }}>📱</div>
            <div style={{ fontSize: "13px", color: COLORS.accent, fontWeight: 600, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>MissedCallText</div>
            <h3 style={{ fontSize: "22px", fontWeight: 700, margin: "0 0 16px", lineHeight: 1.3 }}>Auto-SMS for missed calls</h3>
            <p style={{ color: COLORS.body, lineHeight: 1.7, margin: "0 0 28px", fontSize: "15px" }}>
              When you miss a call while on the job, MissedCallText fires an instant SMS to the caller. They know you got their message. You never lose a lead.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
              {["Instant auto-reply", "Custom message", "Voice greeting", "Stripe billing"].map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: COLORS.body }}>
                  <span style={{ color: COLORS.accent, fontWeight: 700 }}>✓</span> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* ReactivateHQ */}
          <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: "12px", padding: "40px", background: COLORS.bg }}>
            <div style={{
              width: "48px", height: "48px", borderRadius: "10px",
              background: "#fff4ef",
              border: `1px solid #ffd0be`,
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: "24px", fontSize: "24px"
            }}>🔄</div>
            <div style={{ fontSize: "13px", color: COLORS.accent, fontWeight: 600, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>ReactivateHQ</div>
            <h3 style={{ fontSize: "22px", fontWeight: 700, margin: "0 0 16px", lineHeight: 1.3 }}>Win back dormant clients</h3>
            <p style={{ color: COLORS.body, lineHeight: 1.7, margin: "0 0 28px", fontSize: "15px" }}>
              Upload your client list. AI writes a personal message for each one using their name and last service. Most businesses see their first reply within hours.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
              {["AI-personalized messages", "CSV upload", "Campaign scheduling", "Reply inbox"].map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: COLORS.body }}>
                  <span style={{ color: COLORS.accent, fontWeight: 700 }}>✓</span> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{
        borderTop: `1px solid ${COLORS.border}`,
        background: COLORS.surface,
      }}>
        <div ref={(el) => { sectionRefs.current[2] = el; }} style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 40px" }}>
          <div className={`reveal ${visibleSections.has(2) ? 'visible' : ''}`} style={{ marginBottom: "56px" }}>
            <div style={{ fontSize: "13px", color: COLORS.muted, fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "12px" }}>How It Works</div>
            <h2 style={{ fontSize: "36px", fontWeight: 700, letterSpacing: "-1px", margin: 0, lineHeight: 1.2 }}>Up and running in 6 minutes.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "40px" }}>
            {[
              {
                num: "1",
                title: "Sign up in 6 minutes",
                desc: "Connect your business phone and upload your client list. We walk you through every step."
              },
              {
                num: "2",
                title: "Both tools activate immediately",
                desc: "Auto-SMS replies go live for missed calls. Your first reactivation campaign is queued and ready."
              },
              {
                num: "3",
                title: "Clients return",
                desc: "You focus on the work. LocalPilot handles the follow-up, the reactivation, and the missed leads."
              }
            ].map((step, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1} ${visibleSections.has(2) ? 'visible' : ''}`} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{
                  width: "40px", height: "40px",
                  borderRadius: "8px",
                  border: `1px solid ${COLORS.border}`,
                  background: COLORS.bg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "18px", fontWeight: 700, color: COLORS.accent,
                }}>
                  {step.num}
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, margin: 0, lineHeight: 1.3 }}>{step.title}</h3>
                <p style={{ color: COLORS.body, lineHeight: 1.7, margin: 0, fontSize: "15px" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" ref={(el) => { sectionRefs.current[3] = el; }} style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 40px", textAlign: "center" }}>
        <div className={`reveal ${visibleSections.has(3) ? 'visible' : ''}`} style={{ marginBottom: "48px" }}>
          <div style={{ fontSize: "13px", color: COLORS.muted, fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "12px" }}>Pricing</div>
          <h2 style={{ fontSize: "36px", fontWeight: 700, letterSpacing: "-1px", margin: 0, lineHeight: 1.2 }}>Simple, honest pricing.</h2>
        </div>
        <div className={`reveal reveal-delay-1 ${visibleSections.has(3) ? 'visible' : ''}`} style={{
          maxWidth: "480px", margin: "0 auto",
          border: `2px solid ${COLORS.accent}`,
          borderRadius: "12px",
          overflow: "hidden",
          background: COLORS.bg,
        }}>
          <div style={{ padding: "40px 40px 32px", borderBottom: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: "14px", color: COLORS.muted, marginBottom: "8px", fontWeight: 500 }}>LocalPilot Bundle</div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "4px", marginBottom: "8px" }}>
              <span style={{ fontSize: "64px", fontWeight: 800, color: COLORS.accent, lineHeight: 1 }}>$199</span>
              <span style={{ fontSize: "18px", color: COLORS.muted, marginBottom: "8px" }}>/mo</span>
            </div>
            <div style={{ fontSize: "15px", textDecoration: "line-through", color: COLORS.muted }}>$246/mo if bought separately</div>
          </div>
          <div style={{ padding: "32px 40px", borderBottom: `1px solid ${COLORS.border}` }}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, textAlign: "left", display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                "Instant auto-SMS for missed calls",
                "Custom message templates",
                "Voice greeting integration",
                "Stripe billing built-in",
                "AI-personalized reactivation messages",
                "CSV client list upload",
                "Campaign scheduling",
                "Reply inbox management",
                "14-day free trial",
                "Cancel anytime",
              ].map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15px", color: COLORS.body }}>
                  <span style={{ color: COLORS.accent, fontWeight: 700, fontSize: "16px" }}>✓</span> {f}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ padding: "32px 40px", textAlign: "center" }}>
            <Link href="/signup" style={{
              display: "block",
              background: COLORS.accent,
              color: "#fff",
              padding: "16px 32px",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: 700,
              textDecoration: "none",
              marginBottom: "12px",
            }} className="btn-lift">
              Start Free 14-Day Trial
            </Link>
            <div style={{ fontSize: "13px", color: COLORS.muted }}>No credit card required. Cancel anytime.</div>
          </div>
        </div>
      </section>

      {/* OBJECTION BLOCK */}
      <section style={{
        borderTop: `1px solid ${COLORS.border}`,
        background: COLORS.surface,
      }}>
        <div ref={(el) => { sectionRefs.current[4] = el; }} style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>
          <div className={`reveal ${visibleSections.has(4) ? 'visible' : ''}`}>
            <div style={{ fontSize: "13px", color: COLORS.muted, fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "32px" }}>Common Questions</div>
            <div style={{ marginBottom: "36px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 12px" }}>Do I need both tools?</h3>
              <p style={{ color: COLORS.body, lineHeight: 1.7, margin: 0, fontSize: "15px" }}>
                MissedCallText captures new leads. ReactivateHQ brings back old ones. Together, they cover both ends of your client pipeline. If your business runs on repeat customers and phone calls — you need both.
              </p>
            </div>
            <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: "36px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 12px" }}>What if I already have one?</h3>
              <p style={{ color: COLORS.body, lineHeight: 1.7, margin: 0, fontSize: "15px" }}>
                No problem. Contact us and we&apos;ll prorate your existing subscription so you only pay the difference to upgrade to the bundle. You won&apos;t be double-billed.
              </p>
            </div>
          </div>

          {/* Pull Quote */}
          <div className={`reveal reveal-delay-1 ${visibleSections.has(4) ? 'visible' : ''}`} style={{
            border: `1px solid ${COLORS.border}`,
            borderRadius: "12px",
            padding: "40px",
            background: COLORS.bg,
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}>
            <div style={{ fontSize: "40px", color: COLORS.accent, lineHeight: 1 }}>&ldquo;</div>
            <blockquote style={{
              margin: 0,
              fontSize: "20px",
              fontWeight: 600,
              lineHeight: 1.5,
              color: COLORS.text,
              letterSpacing: "-0.3px",
            }}>
              I was losing 3–4 leads a week just from missed calls. LocalPilot paid for itself in the first week. The reactivation campaign brought back 11 clients I had completely written off.
            </blockquote>
            <div>
              <div style={{ fontWeight: 700, fontSize: "15px" }}>Marcus T.</div>
              <div style={{ color: COLORS.muted, fontSize: "13px" }}>HVAC contractor, Dallas TX</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section ref={(el) => { sectionRefs.current[5] = el; }} style={{ background: COLORS.accent, padding: "80px 40px", textAlign: "center" }}>
        <h2 className={`reveal ${visibleSections.has(5) ? 'visible' : ''}`} style={{ fontSize: "40px", fontWeight: 800, color: "#fff", letterSpacing: "-1px", margin: "0 0 16px", lineHeight: 1.2 }}>
          Ready to stop losing leads and bring back your best clients?
        </h2>
        <p style={{ fontSize: "19px", color: "rgba(255,255,255,0.85)", margin: "0 0 36px" }}>
          Both tools. One price. Cancel anytime.
        </p>
        <Link href="/signup" style={{
          display: "inline-block",
          background: "transparent",
          color: "#fff",
          padding: "16px 36px",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: 700,
          textDecoration: "none",
          border: "2px solid rgba(255,255,255,0.8)",
        }} className="btn-lift">
          Start Free Trial →
        </Link>
      </section>

      {/* FOOTER */}
      <footer style={{ background: COLORS.text, color: "#fff", padding: "60px 40px 0" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "60px", paddingBottom: "48px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: "20px", marginBottom: "12px" }}>LocalPilot</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px", lineHeight: 1.7, maxWidth: "240px" }}>
                The complete SMS toolkit for local service businesses. Never miss a lead. Win back every client.
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "13px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>Product</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {["MissedCallText", "ReactivateHQ"].map((item) => (
                  <a key={item} href="#" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: "14px" }}>{item}</a>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "13px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>Company</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {["About", "Contact"].map((item) => (
                  <a key={item} href="#" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: "14px" }}>{item}</a>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "13px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>Legal</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {["Privacy", "Terms"].map((item) => (
                  <a key={item} href="#" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: "14px" }}>{item}</a>
                ))}
              </div>
            </div>
          </div>
          <div style={{ padding: "24px 0", color: "rgba(255,255,255,0.35)", fontSize: "13px" }}>
            © 2025 LocalPilot. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
