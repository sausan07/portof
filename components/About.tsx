"use client";

import { motion } from "framer-motion";
import { Heart, Coffee, Code, Users } from "lucide-react";

const highlights = [
  {
    icon: Code,
    text: "Passionate about coding",
  },
  {
    icon: Users,
    text: "Student leader & team player",
  },
  {
    icon: Heart,
    text: "Creative problem solver",
  },
  {
    icon: Coffee,
    text: "Always learning new things",
  },
];

export default function About() {
  return (
    <section id="about" className="section relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-[var(--color-accent)] uppercase tracking-wider">
            Get to know me
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mt-2 text-[var(--color-text)]">
            About Me
          </h2>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Decorative Card */}
              <div className="glass rounded-3xl p-8 shadow-[var(--shadow-glass)]">
                {/* Avatar Placeholder */}
                <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] flex items-center justify-center mb-6">
                  <span className="font-heading text-8xl font-bold text-white/80">
                    SA
                  </span>
                </div>

                {/* Name Badge */}
                <div className="text-center">
                  <h3 className="font-heading text-2xl font-semibold text-[var(--color-text)]">
                    Sausan Aqiilah
                  </h3>
                  <p className="text-[var(--color-text-secondary)] mt-1">
                    Purbalingga, Indonesia
                  </p>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-2 shadow-lg"
              >
                <span className="text-sm font-medium text-[var(--color-text)]">
                  Born Aug 7, 2005
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-2 shadow-lg"
              >
                <span className="text-sm font-medium text-[var(--color-text)]">
                  GPA 3.85
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass rounded-3xl p-8 shadow-[var(--shadow-glass)]">
              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
                Born in{" "}
                <span className="text-[var(--color-text)] font-medium">
                  Purbalingga
                </span>{" "}
                on August 7th, 2005, I am currently studying{" "}
                <span className="text-[var(--color-text)] font-medium">
                  programming at IDN Polytechnic
                </span>
                . Besides coding, I enjoy community activities, leadership, and
                creative projects.
              </p>

              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
                I believe technology should solve real problems and bring
                <span className="text-[var(--color-accent)] font-medium">
                  {" "}
                  positive impacts
                </span>{" "}
                to people. Currently serving as the{" "}
                <span className="text-[var(--color-text)] font-medium">
                  President of Student Executive Board (BEM)
                </span>
                , I&apos;m passionate about combining technical skills with
                meaningful leadership.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="glass rounded-2xl p-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/50 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-[var(--color-accent)]" />
                  </div>
                  <span className="text-sm font-medium text-[var(--color-text)]">
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
