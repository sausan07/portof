"use client";

import { motion } from "framer-motion";

const funFacts = [
  {
    emoji: "🎬",
    fact: "Movie lover",
  },
  {
    emoji: "🎨",
    fact: "Loves crafting",
  },
  {
    emoji: "🌱",
    fact: "Loves community activities",
  },
  {
    emoji: "💡",
    fact: "Enjoys learning new technologies",
  },
  {
    emoji: "🎥",
    fact: "Dreams of contributing to the film industry",
  },
];

export default function FunFacts() {
  return (
    <section className="section relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-[var(--color-accent)] uppercase tracking-wider">
            Beyond Code
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mt-2 text-[var(--color-text)]">
            Fun Facts
          </h2>
        </motion.div>

        {/* Facts Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {funFacts.map((fact, index) => (
            <motion.div
              key={fact.fact}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass rounded-2xl p-5 text-center shadow-[var(--shadow-glass)] group cursor-default"
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Emoji */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.3,
                }}
                className="text-4xl mb-3"
              >
                {fact.emoji}
              </motion.div>

              {/* Fact Text */}
              <p className="text-xs md:text-sm font-medium text-[var(--color-text-secondary)] leading-snug group-hover:text-[var(--color-text)] transition-colors duration-300">
                {fact.fact}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Decorative Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 text-lg italic text-[var(--color-text-secondary)]"
        >
          &ldquo;Life is a canvas, and I&apos;m determined to paint something
          beautiful with code.&rdquo;
        </motion.p>
      </div>
    </section>
  );
}
