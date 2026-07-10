"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Smile, Heart, CheckCircle, Quote, Phone } from "lucide-react";
import Link from "next/link";

export default function About() {
  const [showCelebrationMessage, setShowCelebrationMessage] = useState(false);

  const handleCelebrationClick = () => {
    setShowCelebrationMessage(true);
    setTimeout(() => setShowCelebrationMessage(false), 5000);
  };


  return (
    <main style={{ paddingTop: "72px" }}>
      {/* Interactive alert */}
      <AnimatePresence>
        {showCelebrationMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: "fixed",
              top: "100px",
              right: "40px",
              background: "var(--color-surface-bright)",
              borderLeft: "4px solid var(--color-burnt-gold)",
              color: "var(--color-text-white)",
              padding: "16px 24px",
              zIndex: 99,
              display: "flex",
              alignItems: "center",
              gap: "12px",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
            }}
          >
            <Phone size={18} style={{ color: "var(--color-burnt-gold)" }} />
            <span className="font-body-md" style={{ fontSize: "14px" }}>
              To inquire about catering or planning family meals, please call +91 91504 98016
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          height: "60vh",
          minHeight: "450px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('/hero_background.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.3) blur(6px)",
            transform: "scale(1.05)",
          }}
        />
        <div
          className="content-container"
          style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: "900px" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span
              className="font-nav-btn text-gold"
              style={{ fontSize: "12px", letterSpacing: "0.25em", fontWeight: 600, textTransform: "uppercase", display: "block", marginBottom: "16px" }}
            >
              Our Story
            </span>

            <h1
              className="font-editorial"
              style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                color: "var(--color-text-white)",
                lineHeight: 1.1,
                marginBottom: "24px",
                fontWeight: 700,
              }}
            >
              The Curry House
            </h1>

            <p
              className="font-editorial-body"
              style={{
                fontSize: "clamp(15px, 2vw, 18px)",
                color: "var(--color-on-surface-variant)",
                maxWidth: "700px",
                margin: "0 auto 32px",
                lineHeight: 1.55,
              }}
            >
              Same Hospitality, Even Better Experience. Bringing you the taste of authentic traditions and freshly prepared live specialties.
            </p>

            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
              <ChevronDown size={24} style={{ color: "var(--color-burnt-gold)", marginTop: "16px" }} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* The Culinary Art & Chemistry Section */}
      <section className="section-gap-lg" style={{ background: "var(--color-surface-lowest)" }}>
        <div
          className="content-container max-layout-width"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <span className="font-nav-btn text-gold" style={{ fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600 }}>
              Live counters
            </span>
            <h2 className="font-editorial" style={{ fontSize: "36px", fontWeight: 600, color: "var(--color-text-white)", lineHeight: 1.2 }}>
              The Alchemy of the Live Counter
            </h2>
            <p className="font-body-md" style={{ color: "var(--color-on-surface-variant)", lineHeight: 1.7, fontSize: "16px" }}>
              At the heart of Manapakkam, our chefs orchestrate a sensory performance. Witness the precision of freshly made variety of appams and signature omelets cooked live. Enjoy the taste, watch the magic!
            </p>

            <div
              style={{
                display: "flex",
                gap: "16px",
                alignItems: "flex-start",
                borderLeft: "2px solid var(--color-burnt-gold)",
                paddingLeft: "24px",
                margin: "12px 0 0",
              }}
            >
              <p
                className="font-editorial-body"
                style={{
                  fontSize: "18px",
                  color: "var(--color-text-white)",
                  lineHeight: 1.5,
                }}
              >
                "Fresh Look. Rich Flavours. Memorable Moments."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "16px" }}>
              <img
                src="/live_tandoor.png"
                alt="Chef cooking"
                style={{
                  width: "100%",
                  height: "380px",
                  objectFit: "cover",
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <img
                src="/live_appam.png"
                alt="Live cooking"
                style={{
                  width: "100%",
                  height: "210px",
                  objectFit: "cover",
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
                }}
              />
              <img
                src="/spices.png"
                alt="Fresh ingredients"
                style={{
                  width: "100%",
                  height: "154px",
                  objectFit: "cover",
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>



      {/* Family-Friendly Dining Details */}
      <section className="section-gap-lg" style={{ background: "var(--color-surface-low)" }}>
        <div
          className="content-container max-layout-width"
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ flex: "1 1 340px", display: "flex", justifyContent: "center" }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "400px",
                aspectRatio: "1",
                borderRadius: "50%",
                overflow: "hidden",
                border: "4px solid rgba(207, 163, 91, 0.2)",
                padding: "16px",
              }}
            >
              <img
                src="/family_dining.png"
                alt="Family Dining"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "50%",
                }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ flex: "1 1 450px", display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <span className="font-nav-btn text-gold" style={{ fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600 }}>
              Hospitality
            </span>
            <h2 className="font-editorial" style={{ fontSize: "36px", fontWeight: 600, color: "var(--color-text-white)", lineHeight: 1.2 }}>
              A Table for Every Generation
            </h2>
            <p className="font-body-md" style={{ color: "var(--color-on-surface-variant)", lineHeight: 1.7, fontSize: "16px" }}>
              The Curry House brings you the perfect blend of delicious flavors and a warm environment designed for family dining. Enjoy traditional recipes prepared with care.
            </p>

            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "16px", margin: "12px 0 24px" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--color-text-white)", fontSize: "15px" }}>
                <Heart size={18} style={{ color: "var(--color-burnt-gold)" }} />
                <span>Family-Friendly Dining Rooms</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--color-text-white)", fontSize: "15px" }}>
                <CheckCircle size={18} style={{ color: "var(--color-burnt-gold)" }} />
                <span>Take Away Service Available</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--color-text-white)", fontSize: "15px" }}>
                <Smile size={18} style={{ color: "var(--color-burnt-gold)" }} />
                <span>Same Great Hospitality, Even Better Experience</span>
              </li>
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <button
                onClick={handleCelebrationClick}
                className="gilded-btn gilded-btn-ghost"
                style={{ padding: "12px 32px" }}
              >
                Catering & Events
              </button>
              <Link
                href="tel:+919150498016"
                className="gilded-btn gilded-btn-solid"
                style={{ padding: "12px 32px", textDecoration: "none" }}
              >
                Call: +91 91504 98016
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
