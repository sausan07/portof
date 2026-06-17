"use client";

import { motion } from "framer-motion";
import { Award, Calendar } from "lucide-react";

const certifications = [
  {
    title: "JavaScript Essentials 2",
    issuer: "Cisco Networking Academy",
    year: "2026",
  },
  {
    title: "Dart Programming Fundamentals",
    issuer: "MySkill",
    year: "2026",
  },
  {
    title: "Objects and Classes in Dart",
    issuer: "MySkill",
    year: "2026",
  },
  {
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy",
    year: "2025",
  },
  {
    title: "Software Engineering Course",
    issuer: "RevoU",
    year: "2025",
  },
  {
    title: "Fullstack Developer Bootcamp",
    issuer: "Santri Coding",
    year: "2025",
  },
  {
    title: "HTML, CSS, JavaScript Fundamentals",
    issuer: "Skillpedia",
    year: "2025",
  },
  {
    title: "Website Development with WordPress",
    issuer: "Skillpedia",
    year: "2025",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section relative">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-[var(--color-accent)]/10 rounded-full blur-[100px] -translate-y-1/2" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-[var(--color-primary)]/10 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-[var(--color-accent)] uppercase tracking-wider">
            Credentials
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mt-2 text-[var(--color-text)]">
            CERTIFICATIONS
          </h2>
        </motion.div>

        {/* Certifications List */}
        <div className="space-y-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass rounded-2xl p-5 shadow-[var(--shadow-glass)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)] flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-accent)] transition-colors duration-300">
                  <Award className="w-6 h-6 text-[var(--color-text)]" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-lg font-semibold text-[var(--color-text)] truncate">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {cert.issuer}
                  </p>
                </div>

                {/* Year Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-secondary)]/30 flex-shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                  <span className="text-xs font-medium text-[var(--color-text)]">
                    {cert.year}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
