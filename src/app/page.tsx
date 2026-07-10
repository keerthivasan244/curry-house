"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  MapPin,
  Clock,
  Phone,
  Compass,
  ArrowRight,
  ShoppingBag,
  Map,
  Flame,
  Award,
  Sparkles,
} from "lucide-react";

export default function Home() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleOrder = (itemName: string) => {
    setToastMessage(`To order ${itemName}, please call +91 91504 98016`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const bentoExperiences = [
    {
      title: "Live Appam Counter",
      desc: "Witness the craft of freshly made variety of appams cooked live. Enjoy the taste, watch the magic!",
      img: "/live_appam.png",
    },
    {
      title: "Live Tandoor",
      desc: "Charred, smoky delights baked inside our traditional clay tandoor oven by our master chefs.",
      img: "/live_tandoor.png",
    },
    {
      title: "Signature Omelets",
      desc: "Wholesome, fluffy signature omelets prepared live on the hot griddle with spices.",
      img: "/signature_omelet.png",
    },
  ];

  const featuredMenuPreview = [
    {
      name: "Ghee Podi Thattu Idly",
      desc: "Soft steamed idly sheets layered with spicy gunpowder podi and pure melted ghee.",
      img: "/thattu_idly.png",
    },
    {
      name: "Madurai Bun Parotta",
      desc: "Round, thick bun-style parotta with multiple soft, flaky, and crispy layers.",
      img: "/bun_parotta.png",
    },
    {
      name: "Madurai Mutton Chukka",
      desc: "Boneless tender mutton pan-roasted with freshly crushed black pepper and curry leaves.",
      img: "/mutton_chukka.png",
    },
  ];

  const highlights = [
    {
      icon: <Award size={32} />,
      title: "New Ambience",
      desc: "Family-friendly dining rooms with upgraded interiors for a premium experience.",
    },
    {
      icon: <Flame size={32} />,
      title: "Live counters",
      desc: "Freshly made variety of appams and signature omelets cooked live in front of you.",
    },
    {
      icon: <Sparkles size={32} />,
      title: "Same Hospitality",
      desc: "Enjoy the same warm hospitality with even better flavors and dining moments.",
    },
  ];

  return (
    <main style={{ paddingTop: "72px" }}>
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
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
            <span className="font-body-md" style={{ fontSize: "14px" }}>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          height: "calc(100vh - 72px)",
          minHeight: "600px",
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
            filter: "brightness(0.35) blur(8px)",
            transform: "scale(1.05)",
          }}
        />
        <div
          className="content-container"
          style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: "900px" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span
              className="font-nav-btn text-gold"
              style={{ fontSize: "12px", letterSpacing: "0.25em", fontWeight: 600, textTransform: "uppercase", display: "block", marginBottom: "16px" }}
            >
              The Curry House is Back
            </span>

            <h1
              className="font-editorial"
              style={{
                fontSize: "clamp(36px, 5.5vw, 72px)",
                color: "var(--color-text-white)",
                lineHeight: 1.1,
                marginBottom: "24px",
                fontWeight: 700,
              }}
            >
              Fresh Look.
              <br />
              Rich Flavours.
            </h1>

            <p
              className="font-editorial-body"
              style={{
                fontSize: "clamp(16px, 2.2vw, 20px)",
                color: "var(--color-on-surface-variant)",
                maxWidth: "600px",
                margin: "0 auto 40px",
                lineHeight: 1.5,
              }}
            >
              Experience family-friendly dining and upgraded takeaway services with our delicious new menu flavors in Manapakkam.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Link
                href="tel:+919150498016"
                className="gilded-btn gilded-btn-solid"
                style={{ padding: "16px 40px", minWidth: "220px", textDecoration: "none" }}
              >
                Call to Order Takeaway
              </Link>
              <Link
                href="/menu"
                className="gilded-btn gilded-btn-ghost"
                style={{ padding: "16px 40px", minWidth: "220px" }}
              >
                View Menu
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "32px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            opacity: 0.6,
          }}
        >
          <span className="font-nav-btn" style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            Scroll
          </span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
            <ChevronDown size={18} style={{ color: "var(--color-burnt-gold)" }} />
          </motion.div>
        </div>
      </section>

      {/* New Ambience Section */}
      <section className="section-gap-lg" style={{ background: "var(--color-surface-dim)" }}>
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
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ position: "relative" }}
          >
            <div
              style={{
                position: "absolute",
                inset: "-16px",
                border: "1px solid rgba(207, 163, 91, 0.3)",
                transform: "translate(16px, 16px)",
                zIndex: 0,
              }}
            />
            <div style={{ position: "relative", zIndex: 1, overflow: "hidden" }}>
              <img
                src="/spices.png"
                alt="Aromatic South Indian spices"
                style={{
                  width: "100%",
                  aspectRatio: "4/5",
                  objectFit: "cover",
                }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <span className="font-nav-btn text-gold" style={{ fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600 }}>
              New Ambience
            </span>
            <h2 className="font-editorial" style={{ fontSize: "38px", fontWeight: 600, color: "var(--color-text-white)", lineHeight: 1.2 }}>
              Better Than Ever
            </h2>
            <p className="font-body-md" style={{ color: "var(--color-on-surface-variant)", lineHeight: 1.7, fontSize: "16px" }}>
              The Curry House is back in Manapakkam with a completely redesigned family-friendly dining space and an upgraded takeaway menu. 
            </p>
            <p className="font-body-md" style={{ color: "rgba(196, 199, 199, 0.8)", lineHeight: 1.7, fontSize: "15px" }}>
              Enjoy the same warm hospitality and even better experiences as you explore our authentic flavors prepared freshly every day. Bring your family and experience the magic of traditional recipes refined to perfection.
            </p>
            <div style={{ marginTop: "16px" }}>
              <Link href="tel:+919150498016" className="gilded-btn gilded-btn-solid" style={{ textDecoration: "none" }}>
                Call: +91 91504 98016
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Counter Bento Boxes */}
      <section className="section-gap-lg" style={{ background: "var(--color-surface-lowest)" }}>
        <div className="content-container max-layout-width">
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span className="font-nav-btn text-gold" style={{ fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>
              Experience Live Food Counters
            </span>
            <h2 className="font-editorial" style={{ fontSize: "36px", color: "var(--color-text-white)", fontWeight: 600 }}>
              Enjoy the Taste. Watch the Magic.
            </h2>
            <div style={{ width: "80px", height: "1px", backgroundColor: "var(--color-burnt-gold)", margin: "16px auto 0" }} />
          </div>

          <div className="bento-grid">
            {bentoExperiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bento-card"
              >
                <div
                  className="bento-card-bg"
                  style={{
                    backgroundImage: `url('${exp.img}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    width: "100%",
                    height: "100%",
                  }}
                />
                <div className="bento-card-overlay">
                  <div className="bento-card-line" />
                  <h3 className="bento-card-title" style={{ fontSize: "24px" }}>{exp.title}</h3>
                  <p className="bento-card-desc">{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight Specs */}
      <section className="section-gap-lg" style={{ background: "var(--color-surface)" }}>
        <div className="content-container max-layout-width">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "var(--gutter)",
            }}
          >
            {highlights.map((prop, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={{
                  background: "var(--color-surface-low)",
                  padding: "40px 32px",
                  border: "1px solid rgba(68, 71, 72, 0.2)",
                }}
              >
                <div style={{ color: "var(--color-burnt-gold)", marginBottom: "24px" }}>{prop.icon}</div>
                <h4
                  className="font-editorial"
                  style={{ fontSize: "20px", color: "var(--color-text-white)", marginBottom: "12px", fontWeight: 600 }}
                >
                  {prop.title}
                </h4>
                <p className="font-body-md" style={{ color: "var(--color-on-surface-variant)", fontSize: "14px", lineHeight: 1.6 }}>
                  {prop.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu Selection Preview */}
      <section className="section-gap-lg" style={{ background: "var(--color-surface-low)" }}>
        <div className="content-container max-layout-width">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "56px",
              flexWrap: "wrap",
              gap: "24px",
            }}
          >
            <div>
              <span className="font-nav-btn text-gold" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                Menu Preview
              </span>
              <h2 className="font-editorial" style={{ fontSize: "36px", fontWeight: 600, color: "var(--color-text-white)" }}>
                Takeaway Favorites
              </h2>
            </div>
            <Link
              href="/menu"
              className="font-nav-btn text-gold"
              style={{
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                borderBottom: "1px solid var(--color-burnt-gold)",
                paddingBottom: "4px",
                fontWeight: 600,
              }}
            >
              View Full Menu
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "var(--gutter)",
            }}
          >
            {featuredMenuPreview.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="menu-card"
              >
                <div className="menu-card-img-container">
                  <img src={item.img} alt={item.name} className="menu-card-img" />
                </div>
                <div className="menu-card-header" style={{ marginBottom: "12px" }}>
                  <h3 className="menu-card-title" style={{ fontSize: "22px" }}>{item.name}</h3>
                </div>
                <p className="menu-card-description">{item.desc}</p>
                <button
                  onClick={() => handleOrder(item.name)}
                  className="gilded-btn gilded-btn-ghost"
                  style={{ width: "100%", padding: "12px" }}
                >
                  Order Takeaway
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="section-gap-lg" style={{ background: "var(--color-surface)", position: "relative" }}>
        <div className="content-container" style={{ textAlign: "center", maxWidth: "800px" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="font-editorial"
              style={{
                fontSize: "clamp(24px, 4vw, 42px)",
                color: "var(--color-text-white)",
                fontStyle: "italic",
                lineHeight: 1.4,
                marginBottom: "24px",
                fontWeight: 500,
              }}
            >
              "Fresh Look. Rich Flavours. Memorable Moments."
            </p>
            <span
              className="font-nav-btn text-gold"
              style={{
                fontSize: "12px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              Only at The Curry House
            </span>
          </motion.div>
        </div>
      </section>

      {/* Map & Address Section */}
      <section id="contact" className="section-gap-lg" style={{ background: "var(--color-surface-lowest)" }}>
        <div
          className="max-layout-width"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            padding: "0 var(--container-padding)",
            gap: "64px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "12px" }}
          >
            <span className="font-nav-btn text-gold" style={{ fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600 }}>
              Visit Us
            </span>
            <h2 className="font-editorial" style={{ fontSize: "38px", color: "var(--color-text-white)", marginBottom: "28px", fontWeight: 600 }}>
              Address & Contact
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                <MapPin size={24} style={{ color: "var(--color-burnt-gold)", flexShrink: 0, marginTop: "4px" }} />
                <div>
                  <strong style={{ display: "block", color: "var(--color-text-white)", fontSize: "16px", marginBottom: "4px" }}>Address</strong>
                  <span className="font-body-md" style={{ color: "var(--color-on-surface-variant)", fontSize: "15px", lineHeight: 1.5 }}>
                    1-38A, Manapakkam Main Road,
                    <br />
                    Dharmarajapuram, Manapakkam,
                    <br />
                    Chennai - 600 125
                    <br />
                    (Near CASA GRAND Wood Side)
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                <Phone size={24} style={{ color: "var(--color-burnt-gold)", flexShrink: 0, marginTop: "4px" }} />
                <div>
                  <strong style={{ display: "block", color: "var(--color-text-white)", fontSize: "16px", marginBottom: "4px" }}>Contact (Call to Order)</strong>
                  <span className="font-body-md" style={{ color: "var(--color-on-surface-variant)", fontSize: "15px", lineHeight: 1.5 }}>
                    Mobile: +91 91504 98016
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ height: "400px", position: "relative", overflow: "hidden" }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "var(--color-surface-bright)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 0.15,
                  backgroundImage: "radial-gradient(var(--color-burnt-gold) 1.5px, transparent 1.5px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <Map size={48} style={{ color: "var(--color-burnt-gold)", marginBottom: "16px", zIndex: 5 }} />
              <p
                className="font-nav-btn"
                style={{ fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-on-surface-variant)", zIndex: 5 }}
              >
                Chennai Map View
              </p>
              <p
                className="font-editorial-body"
                style={{ fontSize: "14px", color: "rgba(196, 199, 199, 0.6)", marginTop: "4px", zIndex: 5 }}
              >
                Near Casa Grand Wood Side, Manapakkam
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
