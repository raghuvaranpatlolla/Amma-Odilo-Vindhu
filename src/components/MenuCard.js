import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function MenuCard({
  item,
  onAddToCart,
  onUpdateQuantity,
  quantity,
}) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const cardY = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [90, 18, -12, -70]);
  const cardScale = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.75, 1], [0.88, 0.95, 1, 0.985, 0.93]);
  const cardOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35, 0.7, 1],
    [0.18, 0.45, 0.88, 1, 0.42]
  );
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.24, 1.06, 1.18]);
  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], ["-14%", "0%", "12%"]);
  const imageRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-1.4, 0, 1.4]);
  const contentY = useTransform(scrollYProgress, [0, 0.5, 1], [22, 0, -10]);

  return (
    <motion.article
      ref={cardRef}
      className="glass-panel menu-card"
      style={{
        overflow: "hidden",
        borderRadius: 28,
        y: cardY,
        scale: cardScale,
        opacity: cardOpacity,
      }}
    >
      <div
        className="menu-card-media"
        style={{ position: "relative", aspectRatio: "16 / 10" }}
      >
        <motion.img
          src={item.image}
          alt={item.name}
          className="menu-card-image"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: imageScale,
            y: imageY,
            rotate: imageRotate,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.04) 10%, rgba(0,0,0,0.5) 100%)",
          }}
        />

        <div className="menu-card-mobile-action">
          {quantity > 0 ? (
            <div className="menu-card-stepper">
              <button
                className="icon-button"
                type="button"
                onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                style={{
                  width: 34,
                  height: 34,
                  background: "rgba(255,255,255,0.08)",
                }}
              >
                -
              </button>
              <strong
                style={{
                  minWidth: 22,
                  textAlign: "center",
                  fontSize: "0.98rem",
                }}
              >
                {quantity}
              </strong>
              <button
                className="icon-button"
                type="button"
                onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                style={{
                  width: 34,
                  height: 34,
                  background: "rgba(255,255,255,0.08)",
                }}
              >
                +
              </button>
            </div>
          ) : (
            <button
              className="primary-button menu-card-mobile-button"
              type="button"
              onClick={() => onAddToCart(item)}
            >
              Add
            </button>
          )}
        </div>
      </div>

      <motion.div className="menu-card-body" style={{ padding: 22, y: contentY }}>
        <div
          className="menu-card-top"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            gap: 16,
            marginBottom: 10,
          }}
        >
          <h3
            className="menu-card-title"
            style={{
              margin: 0,
              fontSize: "2rem",
              lineHeight: 0.95,
            }}
          >
            {item.name}
          </h3>
          <div
            className="menu-card-price"
            style={{
              color: "var(--accent)",
              fontSize: "1.1rem",
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            ₹{item.price}
          </div>
        </div>

        <p
          className="menu-card-description"
          style={{
            margin: "0 0 16px",
            minHeight: 46,
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}
        >
          {item.description}
        </p>

        <div
          className="menu-card-footer"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <span
            style={{
              color: "var(--text-secondary)",
              fontSize: 13,
              letterSpacing: 1.8,
              textTransform: "uppercase",
            }}
          >
            {item.category}
          </span>

          <div className="menu-card-desktop-action">
            {quantity > 0 ? (
              <div className="menu-card-stepper">
                <button
                  className="icon-button"
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                  style={{
                    width: 36,
                    height: 36,
                    background: "rgba(255,255,255,0.08)",
                  }}
                >
                  -
                </button>
                <strong
                  style={{
                    minWidth: 24,
                    textAlign: "center",
                    fontSize: "1rem",
                  }}
                >
                  {quantity}
                </strong>
                <button
                  className="icon-button"
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                  style={{
                    width: 36,
                    height: 36,
                    background: "rgba(255,255,255,0.08)",
                  }}
                >
                  +
                </button>
              </div>
            ) : (
              <button
                className="primary-button"
                type="button"
                onClick={() => onAddToCart(item)}
                style={{ padding: "12px 18px" }}
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
