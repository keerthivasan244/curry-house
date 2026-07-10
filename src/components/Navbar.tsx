"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
  ];

  return (
    <nav className="glass-nav">
      <div className="glass-nav-inner">
        <Link href="/" className="nav-logo">
          The Curry House
        </Link>

        {/* Inline CSS styling helper to avoid Tailwind */}
        <style jsx global>{`
          @media (min-width: 769px) {
            .desktop-links {
              display: flex !important;
            }
            .mobile-toggle {
              display: none !important;
            }
          }
          @media (max-width: 768px) {
            .desktop-links {
              display: none !important;
            }
            .mobile-toggle {
              display: block !important;
            }
          }
        `}</style>

        <div className="desktop-links" style={{ display: "flex", alignItems: "center", gap: "48px" }}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <Link
            href="tel:+919150498016"
            className="gilded-btn gilded-btn-solid"
            style={{ padding: "10px 24px", textDecoration: "none" }}
          >
            Call to Order
          </Link>

          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--color-on-surface)",
              cursor: "pointer",
              display: "none",
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              background: "rgba(20, 19, 19, 0.95)",
              borderBottom: "1px solid var(--color-outline)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "24px 40px",
                gap: "20px",
              }}
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${pathname === link.href ? "active" : ""}`}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: "16px" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
