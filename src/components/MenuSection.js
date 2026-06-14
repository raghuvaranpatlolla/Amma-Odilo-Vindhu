import React from "react";
import { motion } from "framer-motion";
import MenuCard from "./MenuCard";
import { menuData } from "../data/menuData";

const categories = [
  ["biryanis", "Signature Biryanis"],
  ["curries", "Non-Veg Curries"],
  ["rotis", "Rotis & Breads"],
  ["parathas", "Parathas"],
  ["others", "Other Delights"],
  ["beverages", "Beverages"],
];

export default function MenuSection({
  onAddToCart,
  onUpdateQuantity,
  getItemQuantity,
}) {
  return (
    <section id="menu" className="section-shell">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>Our Menu</h2>
        <p>Explore our delicious selection of authentic Indian dishes.</p>
      </motion.div>

      {categories.map(([key, title]) => (
        <div key={key} style={{ marginBottom: 66 }}>
          <motion.h3
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{
              margin: "0 0 24px",
              fontSize: "clamp(2rem, 3vw, 3rem)",
              color: "var(--accent)",
            }}
          >
            {title}
          </motion.h3>

          <div className="menu-grid">
            {menuData[key].map((item, index) => (
              <MenuCard
                key={item.id}
                item={item}
                index={index}
                onAddToCart={onAddToCart}
                onUpdateQuantity={onUpdateQuantity}
                quantity={getItemQuantity(item.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
