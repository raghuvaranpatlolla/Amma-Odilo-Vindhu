import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-color)",
        background: "var(--surface)",
      }}
    >
      <div
        style={{
          width: "min(1180px, calc(100% - 32px))",
          margin: "0 auto",
          padding: "38px 0 44px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: "2rem",
            color: "var(--accent)",
            fontWeight: 700,
          }}
        >
          AMMA ODILO VINDHU RESTAURANT
        </div>
        <p style={{ margin: "10px 0 14px", color: "var(--text-secondary)" }}>
          Authentic Indian Homestyle Cuisine
        </p>
        <p
          style={{
            margin: "0 0 16px",
            color: "var(--text-secondary)",
            fontSize: 14,
          }}
        >
          Dine-in • Drive-through • No-contact delivery
        </p>
        <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: 13 }}>
          © 2026 Amma Odilo Vindhu Restaurant. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
