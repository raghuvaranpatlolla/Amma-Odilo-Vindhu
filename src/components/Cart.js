import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { generatePDF } from "../utils/pdfGenerator";

export default function Cart({
  isOpen,
  cartItems,
  onClose,
  onRemoveItem,
  onUpdateQuantity,
}) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(10, 7, 6, 0.68)",
              backdropFilter: "blur(10px)",
              zIndex: 80,
            }}
          />

          <motion.aside
            initial={
              isMobile
                ? { opacity: 0, y: 90, scale: 0.97 }
                : { opacity: 0, x: 70, scale: 0.92, rotateY: -10 }
            }
            animate={
              isMobile
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 1, x: 0, scale: 1, rotateY: 0 }
            }
            exit={
              isMobile
                ? { opacity: 0, y: 110, scale: 0.98 }
                : { opacity: 0, x: 90, scale: 0.94, rotateY: -8 }
            }
            transition={{ type: "spring", damping: 26, stiffness: 210 }}
            className="glass-panel cart-panel"
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              zIndex: 81,
              width: "min(420px, 100%)",
              height: "100vh",
              borderRadius: 0,
              borderLeft: "1px solid var(--border-color)",
              display: "flex",
              flexDirection: "column",
              transformOrigin: "right center",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.35 }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                padding: "24px 24px 18px",
                borderBottom: "1px solid var(--border-color)",
              }}
            >
              <div>
                <div
                  style={{
                    color: "var(--accent)",
                    textTransform: "uppercase",
                    letterSpacing: 2,
                    fontSize: 12,
                    marginBottom: 6,
                  }}
                >
                  Your Order
                </div>
                <h2 style={{ margin: 0, fontSize: "2.2rem" }}>
                  Cart Summary
                </h2>
              </div>
              <button className="icon-button" type="button" onClick={onClose}>
                ×
              </button>
            </motion.div>

            <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
              {cartItems.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    minHeight: "50vh",
                    display: "grid",
                    placeItems: "center",
                    textAlign: "center",
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                  }}
                >
                  Your cart is empty.
                  <br />
                  Add one of our signature dishes to get started.
                </motion.div>
              ) : (
                <div style={{ display: "grid", gap: 14 }}>
                  {cartItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 40, scale: 0.94 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 20, scale: 0.96 }}
                      transition={{
                        delay: 0.08 + index * 0.06,
                        type: "spring",
                        damping: 24,
                        stiffness: 220,
                      }}
                      className="glass-panel"
                      style={{
                        borderRadius: 24,
                        padding: 14,
                        display: "grid",
                        gridTemplateColumns: "84px 1fr",
                        gap: 14,
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: 84,
                          height: 84,
                          objectFit: "cover",
                          borderRadius: 18,
                        }}
                      />
                      <div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 12,
                          }}
                        >
                          <div>
                            <div
                              style={{
                                fontFamily: '"Cormorant Garamond", serif',
                                fontSize: "1.6rem",
                                lineHeight: 1,
                              }}
                            >
                              {item.name}
                            </div>
                            <div
                              style={{
                                marginTop: 4,
                                color: "var(--accent)",
                                fontWeight: 700,
                              }}
                            >
                              ₹{item.price}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="icon-button"
                            style={{
                              width: 36,
                              height: 36,
                              background: "rgba(255,255,255,0.05)",
                            }}
                          >
                            −
                          </button>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 12,
                            marginTop: 14,
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 10,
                              padding: 6,
                              borderRadius: 999,
                              background: "rgba(255,255,255,0.08)",
                            }}
                          >
                            <button
                              type="button"
                              className="icon-button"
                              style={{ width: 32, height: 32 }}
                              onClick={() =>
                                onUpdateQuantity(item.id, item.quantity - 1)
                              }
                            >
                              −
                            </button>
                            <strong>{item.quantity}</strong>
                            <button
                              type="button"
                              className="icon-button"
                              style={{ width: 32, height: 32 }}
                              onClick={() =>
                                onUpdateQuantity(item.id, item.quantity + 1)
                              }
                            >
                              +
                            </button>
                          </div>
                          <strong>₹{item.price * item.quantity}</strong>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.38 }}
              style={{
                padding: 24,
                borderTop: "1px solid var(--border-color)",
                background: "var(--surface-strong)",
                boxShadow: "0 -18px 40px rgba(0, 0, 0, 0.18)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 14,
                  fontSize: "1.06rem",
                }}
              >
                <span>Total</span>
                <strong style={{ fontSize: "1.4rem" }}>₹{total}</strong>
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                <button
                  className="primary-button"
                  type="button"
                  onClick={() => generatePDF(cartItems, total)}
                  disabled={cartItems.length === 0}
                  style={{
                    width: "100%",
                    opacity: cartItems.length === 0 ? 0.55 : 1,
                  }}
                >
                  Download Order PDF
                </button>
                <button
                  className="secondary-button"
                  type="button"
                  onClick={onClose}
                  style={{ width: "100%" }}
                >
                  Continue Browsing
                </button>
              </div>
            </motion.div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
