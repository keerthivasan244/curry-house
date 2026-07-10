"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Check, ArrowRight } from "lucide-react";

export default function Menu() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("idly");

  const handleOrder = (itemName: string) => {
    setToastMessage(`To order ${itemName}, please call +91 91504 98016`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const menuSections = [
    { id: "idly", label: "Idly Specials" },
    { id: "dosa", label: "Dosa Specials" },
    { id: "parotta-veg", label: "Parotta Specials (Veg)" },
    { id: "tandoori", label: "Tandoori Corner" },
    { id: "appam", label: "Appam (Live Counter)" },
    { id: "parotta-nonveg", label: "Parotta Specials (Non-Veg / Sweet)" },
    { id: "mutton", label: "Mutton Specials" },
    { id: "meals", label: "Meals (Lunch)" },
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    menuSections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 140;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Pamphlet Menu Items Data
  const idlyItems = [
    { name: "GHEE PODI THATTU IDLY", desc: "Soft, wide steamed idly sheets layered with spicy gunpowder podi and pure melted ghee." },
    { name: "PODI MINI IDLY", desc: "Bite-sized steamed mini idlies tossed in aromatic gunpowder spices and fresh cow ghee." },
    { name: "SAMBAR MINI IDLY", desc: "Delightful baby idlies submerged in a steaming bowl of rich, house-ground lentil stew." },
  ];

  const dosaItems = [
    { name: "GHEE DOSAI", desc: "Crispy, thin golden crepe roasted with premium clarified butter." },
    { name: "GHEE PODI DOSAI", desc: "Flaky and crisp golden dosa spiced up with hot gunpowder mix and ghee." },
    { name: "RAVA DOSAI", desc: "Light, lacy, and crispy semolina crepe cooked to golden perfection." },
    { name: "ONION UTAPPAM", desc: "Fluffy, thick rice pancake loaded with chopped caramelized onions and green chillies." },
    { name: "MIXED UTAPPAM", desc: "Comforting thick pancake layered with a colorful mix of chopped garden vegetables." },
    { name: "CURRY HOUSE SPECIAL DOSA", desc: "Our signature custom-layered dosa filled with house special masalas and hints of ghee." },
    { name: "ONION CHEESE DOSA", desc: "Grated gooey cheese and fresh chopped onions loaded on a crispy golden dosa." },
    { name: "SET DOSA VADA CURRY", desc: "Spongy, thick set dosas served with a robust, traditional spiced vada-infused curry gravy." },
    { name: "CHEESE DOSA", desc: "Simple, delicious golden dosa overflowing with warm, melted mozzarella cheese." },
    { name: "CORN CHEESE DOSA", desc: "A sweet combination of tender corn kernels and melted cheese folded in a golden crepe." },
    { name: "GOBI MANCHURIAN DOSA", desc: "A popular fusion crispy dosa stuffed with wok-tossed spicy cauliflower Manchurian." },
  ];

  const parottaVegItems = [
    { name: "PAROTTA", desc: "Classic multi-layered flatbread hand-stretched and griddled to flaky perfection." },
    { name: "VEG KOTHU PAROTTA + VEG KURUMA", desc: "Shredded parotta stir-fried with vegetables and spices, served with fresh aromatic kuruma." },
    { name: "VEECHU PAROTTA + VEG KURUMA", desc: "Paper-thin large parotta folded square, accompanied by savory vegetable kuruma." },
  ];

  const tandooriItems = [
    { name: "TANDOORI ROTI / BUTTER ROTI", desc: "Whole wheat flatbread baked in the clay oven, served plain or glazed with butter." },
    { name: "NAAN / BUTTER NAAN", desc: "Traditional soft and pillowy leavened clay-oven bread finished with fresh butter." },
    { name: "STUFFED KULCHA", desc: "Oven-baked leavened flatbread stuffed with spiced potato and onion mash." },
    { name: "GRILL CHICKEN - HALF / FULL", desc: "Succulent chicken marinated in custom yogurt-spice blend and char-grilled." },
    { name: "TANDOORI CHICKEN - HALF / FULL", desc: "Classic clay-oven roasted chicken with deep red yogurt-spice marinade." },
    { name: "TANDOORI CHICKEN QUARTER", desc: "Perfectly charred quarter piece of juicy, clay-oven tandoori chicken." },
    { name: "CHICKEN TIKKA", desc: "Tender, boneless chicken skewers marinated in tandoori spices and charred." },
    { name: "CHICKEN MALAI KABAB", desc: "Mild and creamy chicken bites marinated in cream, cheese, and cardamom." },
    { name: "HYRALI KEBAB", desc: "Juicy chicken bites marinated in fresh mint, coriander, and regional green herbs." },
  ];

  const appamItems = [
    { name: "APPAM", desc: "Lace-edged bowl-shaped fermented rice pancake, soft in the center and crisp on the sides." },
    { name: "SCHEZWAN APPAM", desc: "Spicy fusion appam drizzled with hot schezwan sauce inside the soft center." },
    { name: "SCHEZWAN CHEESE APPAM", desc: "Fiery schezwan sauce and melted cheese inside our signature crispy appam." },
    { name: "EGG APPAM", desc: "A farm-fresh egg cracked and soft-steamed in the center of a lacy appam." },
    { name: "BULLS EYE APPAM", desc: "Crisp appam featuring a perfectly cooked sunny-side-up egg in the center." },
    { name: "EGG CHEESE APPAM", desc: "A delicious combination of a soft egg and gooey melted cheese in the center of an appam." },
    { name: "CHICKEN APPAM", desc: "Lacy appam loaded with slow-cooked shredded chicken masala in the center." },
  ];

  const parottaNonVegItems = [
    { name: "MADURAI BUN PAROTTA", desc: "Round, thick bun-style parotta with multiple soft, flaky, and crispy layers." },
    { name: "CURRY HOUSE SPECIAL PAROTTA POT", desc: "A royal layered parotta preparation slow-steamed in an earthen pot with rich gravies." },
    { name: "VEECHU PAROTTA", desc: "Large paper-thin parotta, skillfully flipped and folded square." },
    { name: "EGG PEPPER VEECHU PAROTTA", desc: "Paper-thin veechu parotta stuffed with spiced eggs and black pepper." },
    { name: "BUTTER CHOCO VEECHU PAROTTA", desc: "Sweet fusion parotta loaded with rich chocolate spread and fresh butter." },
    { name: "SCHEZWAN EGG CHEESE VEECHU PAROTTA", desc: "A fiery combination of egg, schezwan sauce, and cheese folded in thin parotta." },
    { name: "GHEE SUGAR VEECHU PAROTTA", desc: "Traditional sweet treat of thin veechu parotta glazed with rich ghee and sugar." },
    { name: "EGG KOTHU PAROTTA", desc: "Flaky parotta shredded and stir-fried on a flat top with eggs and aromatic spices." },
    { name: "CHICKEN KOTHU PAROTTA", desc: "Minced flaky parottas tossed with eggs, spices, and juicy shredded chicken." },
    { name: "CURRY HOUSE SPECIAL \"HALWA EGG SET\"", desc: "A unique combination of sweet halwa and rich spiced egg parotta stack." },
    { name: "MADURAI KULAMBU PAROTTA", desc: "Flaky parotta pieces soaked in traditional spicy Madurai salna gravy." },
    { name: "EGG LABBA", desc: "Folded thin parotta packet filled with a rich egg and onion stuffing." },
    { name: "CHICKEN LABA", desc: "Savory stuffed parotta packet filled with seasoned minced chicken and eggs." },
  ];

  const muttonItems = [
    { name: "MADURAI MUTTON CHUKKA", desc: "Boneless tender mutton pan-roasted with freshly crushed black pepper and curry leaves." },
    { name: "MUTTON CHUKKA ONION ROAST", desc: "Dry-roasted mutton chukka sautéed with small onions for extra sweetness." },
    { name: "ATTU KAL PEPPER PAYA", desc: "Nourishing mutton trotters soup slow-simmered with black pepper and spices." },
    { name: "MUTTON KUDAL KULAMBU (BOTTI)", desc: "Traditional rustic tripe curry simmered in a spicy coconut-onion gravy." },
    { name: "MUTTON KUDAL ONION ROAST (BOTTI)", desc: "Savory goat tripe pan-roasted with spices and plenty of small onions." },
    { name: "MUTTON NEJU CURRY KULAMBU", desc: "Rich, aromatic Chettinad style mutton rib and chest bone curry." },
    { name: "MUTTON ERAL (LIVER) GRAVY", desc: "Nutritious mutton liver slow-cooked in a robust, semi-dry spice gravy." },
    { name: "MUTTON ERAL (LIVER) ROAST", desc: "Pan-seared mutton liver cooked with freshly ground black pepper and curry leaves." },
    { name: "MUTTON KARI DOSAI", desc: "A premium thick dosa topped with spiced minced mutton, egg, and curry leaves." },
  ];

  const mealsItems = [
    { name: "VEGETARIAN MEALS", desc: "Hot steamed rice, ghee with paruppu podi rice, kootu, poriyal, sambar, kara kulambu, rasam, curd, and pappad." },
    { name: "NON-VEG MEALS", desc: "Hot steamed rice, chicken kulambu, fish kulambu, karuvadu thokku, single egg gravy, rasam, curd, and pappad." },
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
              top: "160px",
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

      {/* Hero Header */}
      <section
        style={{
          position: "relative",
          height: "40vh",
          minHeight: "300px",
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
            backgroundImage: "url('/spices.png')",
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
              style={{ fontSize: "12px", letterSpacing: "0.3em", fontWeight: 600, textTransform: "uppercase", display: "block", marginBottom: "16px" }}
            >
              The Culinary Manuscript
            </span>
            <h1
              className="font-editorial"
              style={{
                fontSize: "clamp(32px, 4vw, 56px)",
                color: "var(--color-text-white)",
                lineHeight: 1.1,
                marginBottom: "16px",
                fontWeight: 700,
              }}
            >
              A Symphony of Flavors
            </h1>
            <p
              className="font-editorial-body"
              style={{
                fontSize: "clamp(15px, 2vw, 18px)",
                color: "var(--color-on-surface-variant)",
                maxWidth: "600px",
                margin: "0 auto",
                lineHeight: 1.5,
              }}
            >
              Take Away Menu. Order fresh South Indian specialties prepared with authenticity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky Category Nav */}
      <div
        style={{
          position: "sticky",
          top: "71px",
          zIndex: 40,
          background: "rgba(14, 14, 14, 0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--color-outline)",
          overflowX: "auto",
        }}
      >
        <div
          className="max-layout-width"
          style={{
            display: "flex",
            gap: "28px",
            padding: "16px var(--container-padding)",
            whiteSpace: "nowrap",
          }}
        >
          {menuSections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className="font-nav-btn"
              style={{
                background: "transparent",
                border: "none",
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                fontWeight: 600,
                color: activeSection === sec.id ? "var(--color-burnt-gold)" : "var(--color-on-surface-variant)",
                cursor: "pointer",
                padding: "2px 0",
                borderBottom: `2px solid ${activeSection === sec.id ? "var(--color-burnt-gold)" : "transparent"}`,
                transition: "all 0.3s ease",
              }}
            >
              {sec.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Builder Helper Component */}
      <style jsx global>{`
        .category-title-container {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 48px;
          border-bottom: 1px solid rgba(207, 163, 91, 0.2);
          padding-bottom: 20px;
        }
        .order-btn-minimal {
          background: transparent;
          border: none;
          color: var(--color-burnt-gold);
          font-family: var(--font-poppins), sans-serif;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          cursor: pointer;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 0;
          transition: all 0.3s ease;
        }
        .order-btn-minimal:hover {
          color: var(--color-text-white);
        }
      `}</style>

      {/* 1. Idly Specials */}
      <section id="idly" className="section-gap-lg" style={{ background: "var(--color-surface)" }}>
        <div className="content-container max-layout-width">
          <div className="category-title-container">
            <div>
              <span className="font-nav-btn text-gold" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                Steamed Delights
              </span>
              <h2 className="font-editorial" style={{ fontSize: "32px", fontWeight: 600, color: "var(--color-text-white)" }}>
                Idly Specials
              </h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--gutter)" }}>
            {idlyItems.map((item, idx) => (
              <div key={idx} className="menu-card menu-card-border-accent">
                <h3 className="menu-card-title" style={{ fontSize: "20px", marginBottom: "8px" }}>{item.name}</h3>
                <p className="menu-card-description" style={{ marginBottom: "16px" }}>{item.desc}</p>
                <button onClick={() => handleOrder(item.name)} className="order-btn-minimal">
                  Order Takeaway <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Dosa Specials */}
      <section id="dosa" className="section-gap-lg" style={{ background: "var(--color-surface-low)" }}>
        <div className="content-container max-layout-width">
          <div className="category-title-container">
            <div>
              <span className="font-nav-btn text-gold" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                Crisp Crepes
              </span>
              <h2 className="font-editorial" style={{ fontSize: "32px", fontWeight: 600, color: "var(--color-text-white)" }}>
                Dosa Specials
              </h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--gutter)" }}>
            {dosaItems.map((item, idx) => (
              <div key={idx} className="menu-card menu-card-border-accent">
                <h3 className="menu-card-title" style={{ fontSize: "20px", marginBottom: "8px" }}>{item.name}</h3>
                <p className="menu-card-description" style={{ marginBottom: "16px" }}>{item.desc}</p>
                <button onClick={() => handleOrder(item.name)} className="order-btn-minimal">
                  Order Takeaway <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Parotta Specials (Veg) */}
      <section id="parotta-veg" className="section-gap-lg" style={{ background: "var(--color-surface)" }}>
        <div className="content-container max-layout-width">
          <div className="category-title-container">
            <div>
              <span className="font-nav-btn text-gold" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                Hand-Stretched Flatbreads
              </span>
              <h2 className="font-editorial" style={{ fontSize: "32px", fontWeight: 600, color: "var(--color-text-white)" }}>
                Parotta Specials (Veg)
              </h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--gutter)" }}>
            {parottaVegItems.map((item, idx) => (
              <div key={idx} className="menu-card menu-card-border-accent">
                <h3 className="menu-card-title" style={{ fontSize: "20px", marginBottom: "8px" }}>{item.name}</h3>
                <p className="menu-card-description" style={{ marginBottom: "16px" }}>{item.desc}</p>
                <button onClick={() => handleOrder(item.name)} className="order-btn-minimal">
                  Order Takeaway <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Tandoori Corner */}
      <section id="tandoori" className="section-gap-lg" style={{ background: "var(--color-surface-low)" }}>
        <div className="content-container max-layout-width">
          <div className="category-title-container">
            <div>
              <span className="font-nav-btn text-gold" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                Baked in the Clay Oven
              </span>
              <h2 className="font-editorial" style={{ fontSize: "32px", fontWeight: 600, color: "var(--color-text-white)" }}>
                Tandoori Corner
              </h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--gutter)" }}>
            {tandooriItems.map((item, idx) => (
              <div key={idx} className="menu-card menu-card-border-accent">
                <h3 className="menu-card-title" style={{ fontSize: "20px", marginBottom: "8px" }}>{item.name}</h3>
                <p className="menu-card-description" style={{ marginBottom: "16px" }}>{item.desc}</p>
                <button onClick={() => handleOrder(item.name)} className="order-btn-minimal">
                  Order Takeaway <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Appam (Live Counter) */}
      <section id="appam" className="section-gap-lg" style={{ background: "var(--color-surface-lowest)" }}>
        <div className="content-container max-layout-width">
          <div className="category-title-container">
            <div>
              <span className="font-nav-btn text-gold" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                Made Live in the Appachatti
              </span>
              <h2 className="font-editorial" style={{ fontSize: "32px", fontWeight: 600, color: "var(--color-text-white)" }}>
                Appam (Live Counter)
              </h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--gutter)" }}>
            {appamItems.map((item, idx) => (
              <div key={idx} className="menu-card menu-card-border-accent">
                <h3 className="menu-card-title" style={{ fontSize: "20px", marginBottom: "8px" }}>{item.name}</h3>
                <p className="menu-card-description" style={{ marginBottom: "16px" }}>{item.desc}</p>
                <button onClick={() => handleOrder(item.name)} className="order-btn-minimal">
                  Order Takeaway <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Parotta Specials (Non-Veg / Sweet) */}
      <section id="parotta-nonveg" className="section-gap-lg" style={{ background: "var(--color-surface)" }}>
        <div className="content-container max-layout-width">
          <div className="category-title-container">
            <div>
              <span className="font-nav-btn text-gold" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                Rich Stuffings & Shreds
              </span>
              <h2 className="font-editorial" style={{ fontSize: "32px", fontWeight: 600, color: "var(--color-text-white)" }}>
                Parotta Specials (Non-Veg / Sweet)
              </h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--gutter)" }}>
            {parottaNonVegItems.map((item, idx) => (
              <div key={idx} className="menu-card menu-card-border-accent">
                <h3 className="menu-card-title" style={{ fontSize: "20px", marginBottom: "8px" }}>{item.name}</h3>
                <p className="menu-card-description" style={{ marginBottom: "16px" }}>{item.desc}</p>
                <button onClick={() => handleOrder(item.name)} className="order-btn-minimal">
                  Order Takeaway <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Mutton Specials */}
      <section id="mutton" className="section-gap-lg" style={{ background: "var(--color-surface-low)" }}>
        <div className="content-container max-layout-width">
          <div className="category-title-container">
            <div>
              <span className="font-nav-btn text-gold" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                Madurai Legacy & Slow Roasts
              </span>
              <h2 className="font-editorial" style={{ fontSize: "32px", fontWeight: 600, color: "var(--color-text-white)" }}>
                Mutton Specials
              </h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--gutter)" }}>
            {muttonItems.map((item, idx) => (
              <div key={idx} className="menu-card menu-card-border-accent">
                <h3 className="menu-card-title" style={{ fontSize: "20px", marginBottom: "8px" }}>{item.name}</h3>
                <p className="menu-card-description" style={{ marginBottom: "16px" }}>{item.desc}</p>
                <button onClick={() => handleOrder(item.name)} className="order-btn-minimal">
                  Order Takeaway <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Meals (Lunch) */}
      <section id="meals" className="section-gap-lg" style={{ background: "var(--color-surface-lowest)" }}>
        <div className="content-container max-layout-width">
          <div className="category-title-container">
            <div>
              <span className="font-nav-btn text-gold" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: "8px" }}>
                Complete Mid-Day Feasts
              </span>
              <h2 className="font-editorial" style={{ fontSize: "32px", fontWeight: 600, color: "var(--color-text-white)" }}>
                Meals (Lunch)
              </h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "var(--gutter)" }}>
            {mealsItems.map((item, idx) => (
              <div key={idx} className="menu-card menu-card-border-accent" style={{ padding: "40px" }}>
                <h3 className="menu-card-title" style={{ fontSize: "24px", marginBottom: "12px", color: "var(--color-burnt-gold)" }}>{item.name}</h3>
                <p className="menu-card-description" style={{ fontSize: "15px", lineHeight: 1.6, marginBottom: "24px" }}>{item.desc}</p>
                <button onClick={() => handleOrder(item.name)} className="order-btn-minimal" style={{ fontSize: "13px" }}>
                  Order Takeaway Feast <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
