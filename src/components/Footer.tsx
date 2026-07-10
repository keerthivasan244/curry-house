"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() !== "") {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="footer-wrap">
      <div
        className="max-layout-width"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "var(--gutter)",
          padding: "0 var(--container-padding)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <span
            className="font-editorial"
            style={{ fontSize: "28px", color: "var(--color-on-surface)", fontWeight: 700, textTransform: "uppercase" }}
          >
            The Curry House
          </span>
          <p
            className="font-body-md"
            style={{ color: "var(--color-on-surface-variant)", opacity: 0.8, lineHeight: 1.6 }}
          >
            Experience live food counters, freshly made appams, and signature menu items in a family-friendly dining environment.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h4
            className="font-nav-btn"
            style={{
              fontSize: "12px",
              color: "var(--color-burnt-gold)",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontWeight: 600,
            }}
          >
            Explore
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
            <li>
              <Link href="/" className="font-body-md nav-link" style={{ fontSize: "14px", padding: 0 }}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/menu" className="font-body-md nav-link" style={{ fontSize: "14px", padding: 0 }}>
                Menu
              </Link>
            </li>
            <li>
              <Link href="/about" className="font-body-md nav-link" style={{ fontSize: "14px", padding: 0 }}>
                About
              </Link>
            </li>
          </ul>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h4
            className="font-nav-btn"
            style={{
              fontSize: "12px",
              color: "var(--color-burnt-gold)",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontWeight: 600,
            }}
          >
            Visit Us
          </h4>
          <p
            className="font-body-md"
            style={{ color: "var(--color-on-surface-variant)", lineHeight: 1.6 }}
          >
            1-38A, Manapakkam Main Road,
            <br />
            Dharmarajapuram, Manapakkam,
            <br />
            Chennai - 600 125
            <br />
            (Near CASA GRAND Wood Side)
          </p>
          <p
            className="font-body-md"
            style={{ color: "var(--color-on-surface-variant)", opacity: 0.8 }}
          >
            MOB: +91 91504 98016
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h4
            className="font-nav-btn"
            style={{
              fontSize: "12px",
              color: "var(--color-burnt-gold)",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontWeight: 600,
            }}
          >
            Take Away
          </h4>
          <p
            className="font-body-md"
            style={{ color: "var(--color-on-surface-variant)", lineHeight: 1.5 }}
          >
            Call us to place your takeaway orders or reserve home catering options.
          </p>
          <p
            className="font-nav-btn text-gold"
            style={{ fontSize: "16px", fontWeight: 600, marginTop: "8px" }}
          >
            +91 91504 98016
          </p>
        </div>
      </div>

      <div
        className="max-layout-width"
        style={{
          marginTop: "64px",
          padding: "24px var(--container-padding) 0",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          textAlign: "center",
        }}
      >
        <p
          className="font-body-md"
          style={{ color: "var(--color-on-surface-variant)", opacity: 0.6, fontSize: "14px" }}
        >
          © 2026 The Curry House, Manapakkam, Chennai. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
