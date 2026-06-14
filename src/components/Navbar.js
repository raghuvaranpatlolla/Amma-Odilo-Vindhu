import React from "react";
import { motion } from "framer-motion";

export default function Navbar({
  isDark,
  cartCount,
  onToggleTheme,
  onToggleCart,
}) {
  return (
    <motion.header
      className="site-header"
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 30,
        borderBottom: "1px solid var(--border-color)",
        background: "color-mix(in srgb, var(--bg-primary) 65%, transparent)",
        backdropFilter: "blur(18px)",
      }}
    >
      <div
        className="site-header-inner"
        style={{
          width: "min(1180px, calc(100% - 32px))",
          margin: "0 auto",
          minHeight: 82,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        <div className="site-brand">
          <div
            className="site-brand-title"
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
              fontWeight: 700,
              letterSpacing: 0.2,
              color: "var(--accent)",
            }}
          >
            AMMA ODILO VINDHU
          </div>
          <div
            className="site-brand-subtitle"
            style={{
              fontSize: 12,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "var(--text-secondary)",
            }}
          >
            Restaurant
          </div>
        </div>

        <div className="site-actions" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            className="icon-button theme-toggle-button"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
          >
            {isDark ? "◐" : "☾"}
          </button>

          <button
            className="icon-button cart-nav-button"
            type="button"
            onClick={onToggleCart}
            aria-label="Open cart"
            style={{
              width: 54,
              position: "relative",
              background:
                "linear-gradient(135deg, var(--accent) 0%, var(--accent-deep) 100%)",
              color: "#fff",
              border: "none",
            }}
          >
            Cart
            {cartCount > 0 ? (
              <span
                style={{
                  position: "absolute",
                  top: -4,
                  right: -1,
                  minWidth: 22,
                  height: 22,
                  padding: "0 6px",
                  borderRadius: 999,
                  background: "#dc4f4f",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {cartCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
