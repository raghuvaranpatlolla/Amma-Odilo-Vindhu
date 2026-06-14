import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Contact() {
  const sectionRef = useRef(null);
  const infoRef = useRef(null);
  const mapRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: infoProgress } = useScroll({
    target: infoRef,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: mapProgress } = useScroll({
    target: mapRef,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.5, 1], [70, 0, -36]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.2, 0.5, 1], [0.2, 0.72, 1, 0.46]);
  const infoY = useTransform(infoProgress, [0, 0.35, 0.65, 1], [90, 18, 0, -65]);
  const infoScale = useTransform(infoProgress, [0, 0.35, 0.65, 1], [0.9, 0.96, 1, 0.94]);
  const infoOpacity = useTransform(infoProgress, [0, 0.15, 0.4, 0.8, 1], [0.18, 0.5, 0.92, 1, 0.44]);
  const mapY = useTransform(mapProgress, [0, 0.35, 0.65, 1], [110, 22, 0, -72]);
  const mapScale = useTransform(mapProgress, [0, 0.35, 0.65, 1], [0.88, 0.95, 1, 0.93]);
  const mapOpacity = useTransform(mapProgress, [0, 0.15, 0.4, 0.8, 1], [0.16, 0.46, 0.9, 1, 0.4]);

  return (
    <section id="contact" ref={sectionRef} className="section-shell">
      <motion.div
        className="section-heading"
        style={{ y: headingY, opacity: headingOpacity }}
      >
        <h2>Visit Us</h2>
        <p>We&apos;re open 24/7 to serve you.</p>
      </motion.div>

      <div className="contact-grid">
        <motion.div
          ref={infoRef}
          className="glass-panel"
          style={{
            borderRadius: 30,
            padding: 28,
            y: infoY,
            scale: infoScale,
            opacity: infoOpacity,
          }}
        >
          <div
            style={{
              color: "var(--accent)",
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 12,
              marginBottom: 10,
            }}
          >
            Contact Information
          </div>

          <div style={{ display: "grid", gap: 22 }}>
            <div>
              <h3 style={{ margin: "0 0 6px", fontSize: "1.8rem" }}>Address</h3>
              <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: 1.7 }}>
                JWCM+MQ5, Sadashivpet
                <br />
                Telangana 502291
              </p>
            </div>
            <div>
              <h3 style={{ margin: "0 0 6px", fontSize: "1.8rem" }}>Phone</h3>
              <a
                href="tel:09963169738"
                style={{ color: "var(--text-secondary)" }}
              >
                099631 69738
              </a>
            </div>
            <div>
              <h3 style={{ margin: "0 0 6px", fontSize: "1.8rem" }}>Hours</h3>
              <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: 1.7 }}>
                Open 24 Hours
                <br />
                Every day, all day
              </p>
            </div>
          </div>

          <a
            className="primary-button"
            href="https://maps.google.com/?q=AMMA+ODILO+VINDHU+RESTAURANT"
            target="_blank"
            rel="noreferrer"
            style={{ marginTop: 24 }}
          >
            Get Directions
          </a>
        </motion.div>

        <motion.div
          ref={mapRef}
          className="glass-panel"
          style={{
            borderRadius: 30,
            overflow: "hidden",
            minHeight: 420,
            y: mapY,
            scale: mapScale,
            opacity: mapOpacity,
          }}
        >
          <iframe
            title="Restaurant location"
            src="https://www.google.com/maps?q=AMMA%20ODILO%20VINDHU%20RESTAURANT&z=15&output=embed"
            style={{ width: "100%", height: "100%", border: 0 }}
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
