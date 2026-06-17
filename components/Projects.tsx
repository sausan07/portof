"use client";

import { motion } from "framer-motion";
import { Code, Droplet, Users, Mic, Sparkles } from "lucide-react";

const skillAreas = [
  {
    title: "Technology & Software Development",
    icon: Code,
    color: "#F6CFC7",
    points: [
      "Developed beginner-level websites and applications.",
      "Built fullstack projects and designed mobile UI.",
    ],
  },
  {
    title: "IoT & Engineering",
    icon: Droplet,
    color: "#FFDCCF",
    points: [
      "Led an IoT underwater drone project using water sensors.",
    ],
  },
  {
    title: "Leadership & Project Management",
    icon: Users,
    color: "#E7B8A2",
    points: [
      "President of Student Executive Board (BEM).",
      "Led technology and educational projects.",
      "Experienced in team coordination and event management.",
    ],
  },
  {
    title: "Public Speaking & Facilitation",
    icon: Mic,
    color: "#F6CFC7",
    points: [
      "Facilitator at Kampoeng Liburan and Kampoeng Dolanan.",
      "Speaker and craft mentor in community activities.",
    ],
  },
  {
    title: "Creativity & Entrepreneurship",
    icon: Sparkles,
    color: "#FFDCCF",
    points: [
      "Winner of UMKM Cilacap Competition with eco-enzyme products.",
      "Active in leadership and creative programs.",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section relative">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-[var(--color-secondary)]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-[var(--color-primary)]/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-[var(--color-accent)] uppercase tracking-wider">
            What I Do
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mt-2 text-[var(--color-text)]">
            Skills & Expertise
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 shadow-[var(--shadow-glass)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 group"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: area.color }}
              >
                <area.icon className="w-7 h-7 text-[var(--color-text)]" />
              </div>

              {/* Title */}
              <h3 className="font-heading text-lg font-semibold text-[var(--color-text)] mb-3">
                {area.title}
              </h3>

              {/* Points */}
              <ul className="space-y-2">
                {area.points.map((point, pointIndex) => (
                  <li
                    key={pointIndex}
                    className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] mt-2 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
