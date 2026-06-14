import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const reviews = [
  {
    id: 1,
    name: "Rajesh Kumar",
    rating: 5,
    comment: "I went with family. Food was amazing and we enjoyed every dish.",
    date: "Jan 2024",
  },
  {
    id: 2,
    name: "Priya Sharma",
    rating: 5,
    comment: "Chicken curry is very tasty and the biryani is a must try here.",
    date: "Dec 2023",
  },
  {
    id: 3,
    name: "Anil Reddy",
    rating: 4,
    comment: "Great food quality and service. The mutton masala is excellent.",
    date: "Jan 2024",
  },
  {
    id: 4,
    name: "Sridevi M",
    rating: 5,
    comment:
      "Best restaurant in Sadashivpet with authentic flavors and generous portions.",
    date: "Dec 2023",
  },
];

export default function Reviews() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.5, 1], [70, 0, -40]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.2, 0.5, 1], [0.2, 0.7, 1, 0.45]);

  return (
    <section ref={sectionRef} className="section-shell">
      <motion.div
        className="section-heading"
        style={{ y: headingY, opacity: headingOpacity }}
      >
        <h2>What Our Customers Say</h2>
        <p style={{ display: "flex", justifyContent: "center", gap: 10 }}>
          <strong style={{ color: "var(--accent)" }}>4.4</strong>
          <span style={{ color: "var(--accent)" }}>★★★★☆</span>
          <span>(293 reviews)</span>
        </p>
      </motion.div>

      <div className="review-grid">
        {reviews.map((review, index) => {
          const startY = index % 2 === 0 ? 85 : 115;
          const midY = index % 2 === 0 ? -8 : 10;
          const endY = index % 2 === 0 ? -70 : -48;
          const startRotate = index % 2 === 0 ? -1.5 : 1.5;
          const endRotate = index % 2 === 0 ? 1.2 : -1.2;

          return (
            <ReviewCard
              key={review.id}
              review={review}
              startY={startY}
              midY={midY}
              endY={endY}
              startRotate={startRotate}
              endRotate={endRotate}
            />
          );
        })}
      </div>
    </section>
  );
}

function ReviewCard({ review, startY, midY, endY, startRotate, endRotate }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [startY, 12, midY, endY]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.4, 0.8, 1], [0.16, 0.48, 0.92, 1, 0.46]);
  const scale = useTransform(scrollYProgress, [0, 0.35, 0.6, 1], [0.9, 0.965, 1, 0.94]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [startRotate, 0, endRotate]);

  return (
    <motion.article
      ref={cardRef}
      className="glass-panel"
      style={{ borderRadius: 28, padding: 26, y, opacity, scale, rotate }}
    >
      <div style={{ display: "flex", gap: 16 }}>
        <div
          style={{
            width: 52,
            height: 52,
            flexShrink: 0,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            background:
              "linear-gradient(135deg, var(--accent) 0%, var(--accent-deep) 100%)",
            color: "#fff",
            fontWeight: 700,
          }}
        >
          {review.name.charAt(0)}
        </div>
        <div>
          <h3 style={{ margin: "0 0 6px", fontSize: "1.65rem" }}>{review.name}</h3>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 10,
              color: "var(--accent)",
            }}
          >
            <span>
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </span>
            <span style={{ color: "var(--text-secondary)", fontSize: 13 }}>
              {review.date}
            </span>
          </div>
          <p
            style={{
              margin: 0,
              color: "var(--text-secondary)",
              lineHeight: 1.7,
            }}
          >
            {review.comment}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
