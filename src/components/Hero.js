import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const heroImage =
  "https://static.prod-images.emergentagent.com/jobs/78a55098-5f74-42ab-849d-96f2ca66142f/images/856db2af358f1dd456e5091b13a210469b53575ccda2aa7280c7e05ec29c7c16.png";

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.16]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, 2.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.28]);

  return (
    <section
      ref={heroRef}
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "grid",
        placeItems: "center",
      }}
    >
      <motion.div
        initial={{ scale: 1.08, rotate: -1.2 }}
        animate={{ scale: 1.03, rotate: [0, 1.1, -0.8, 0.6, 0] }}
        transition={{
          duration: 18,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          inset: 0,
          scale: imageScale,
          y: imageY,
          rotate: imageRotate,
          backgroundImage: `linear-gradient(180deg, rgba(8, 5, 4, 0.28), rgba(8, 5, 4, 0.68)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "min(1180px, calc(100% - 32px))",
          padding: "140px 0 90px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            maxWidth: 1120,
            textAlign: "center",
            y: contentY,
            opacity: contentOpacity,
          }}
        >
          <h1
            style={{
              margin: 0,
              color: "#fff",
              fontSize: "clamp(3rem, 7vw, 5.8rem)",
              lineHeight: 1,
              letterSpacing: -1.5,
            }}
          >
            Authentic Indian
            <br />
            <span style={{ color: "var(--accent)" }}>Homestyle Cuisine</span>
          </h1>

          <p
            style={{
              maxWidth: 980,
              margin: "28px auto 34px",
              color: "rgba(255, 244, 233, 0.84)",
              fontSize: "clamp(1.05rem, 2vw, 1.18rem)",
              lineHeight: 1.7,
            }}
          >
            Experience the warmth of traditional Indian flavors at Amma Odilo
            Vindhu Restaurant
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 12,
              marginBottom: 36,
            }}
          >
            <div className="accent-pill">Sadashivpet, Telangana</div>
            <div className="accent-pill">Open 24 Hours</div>
            <div className="accent-pill">099631 69738</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
