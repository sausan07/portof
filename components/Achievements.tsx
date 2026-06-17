"use client";

import { motion } from "framer-motion";
import { Trophy, GraduationCap, Users, Mic } from "lucide-react";

const achievements = [
  {
    emoji: "🏆",
    title: "Winner of UMKM Cilacap Competition",
    icon: Trophy,
    color: "#FFD700",
  },
  {
    emoji: "🎓",
    title: "GPA 3.85",
    icon: GraduationCap,
    color: "#F6CFC7",
  },
  {
    emoji: "👩‍💼",
    title: "President of BEM",
    icon: Users,
    color: "#E7B8A2",
  },
  {
    emoji: "🎤",
    title: "Speaker and Craft Mentor",
    icon: Mic,
    color: "#FFDCCF",
  },
];

export default function Achievements() {
  return (
    <section className="section relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-primary)]/10 via-transparent to-[var(--color-secondary)]/10" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-[var(--color-accent)] uppercase tracking-wider">
            Recognition
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mt-2 text-[var(--color-text)]">
            Achievements
          </h2>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 text-center shadow-[var(--shadow-glass)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 group cursor-default"
              whileHover={{ y: -5 }}
            >
              {/* Emoji */}
              <motion.div
                initial={{ rotate: 0 }}
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
                className="text-5xl mb-4"
              >
                {achievement.emoji}
              </motion.div>

              {/* Title */}
              <h3 className="font-medium text-[var(--color-text)] text-sm md:text-base leading-tight">
                {achievement.title}
              </h3>

              {/* Subtle Bottom Accent */}
              <div
                className="mt-4 mx-auto w-12 h-1 rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundColor: achievement.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
