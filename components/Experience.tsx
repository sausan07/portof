"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Chairperson | Student Executive Board (BEM)",
    period: "2025-Present",
    location: "IDN Polytechnic",
    description:
      "Led student programs and organizational activities. Coordinated committees and represented students in events.",
    color: "#F6CFC7",
  },
  {
    title: "Pertiwi Division | GEMA",
    period: "2025-Present",
    location: "Gerakan Para Memuda",
    description:
      "Organized youth development activities. Supported community and educational programs.",
    color: "#FFDCCF",
  },
  {
    title: "Facilitator | Kampoeng Dolanan",
    period: "2017-Present",
    location: "Community",
    description:
      "Facilitated creative and educational activities for children. Conducted interactive sessions and workshops.",
    color: "#E7B8A2",
  },
  {
    title: "Craft Tutor | Community Events",
    period: "2022-2024",
    location: "Local Workshops",
    description:
      "Taught various types of handicrafts in local workshops. Encouraged participants to explore creativity through hands-on activities.",
    color: "#F6CFC7",
  },
  {
    title: "Head of Discipline | OSIS",
    period: "2021-2023",
    location: "Intra-School Student Organization",
    description:
      "Managed discipline programs and student regulations. Promoted awareness of school rules.",
    color: "#FFDCCF",
  },
  {
    title: "Chairperson | KIR",
    period: "2021-2023",
    location: "Youth Scientific Club",
    description:
      "Led student research and scientific activities. Encouraged participation in competitions and projects.",
    color: "#E7B8A2",
  },
  {
    title: "Vice Chairperson | CLC",
    period: "2021-2023",
    location: "Cilacap Language Community",
    description:
      "Supported English learning programs and events. Assisted in organizing workshops and discussions.",
    color: "#F6CFC7",
  },
  {
    title: "Treasurer | Language Guard",
    period: "2021-2023",
    location: "Student Organization",
    description:
      "Managed organizational finances and records. Prepared financial reports and documentation.",
    color: "#FFDCCF",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section relative">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-[var(--color-accent)]/10 rounded-full blur-[100px] -translate-y-1/2" />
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
            Leadership Journey
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mt-2 text-[var(--color-text)]">
            Organizational Experiences
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[11px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--color-primary)] via-[var(--color-accent)] to-[var(--color-secondary)]" />

          {/* Timeline Items */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  index % 2 === 0
                    ? "md:flex-row-reverse"
                    : "md:flex-row"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
                    className="w-4 h-4 rounded-full border-4 border-[var(--color-background)] shadow-lg"
                    style={{ backgroundColor: exp.color }}
                  />
                </div>

                {/* Content Card */}
                <div
                  className={`ml-10 md:ml-0 w-full md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <div className="glass rounded-2xl p-6 shadow-[var(--shadow-glass)] hover:shadow-[var(--shadow-hover)] transition-shadow duration-300">
                    {/* Period Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-primary)]/30 mb-3">
                      <Calendar className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                      <span className="text-xs font-medium text-[var(--color-text)]">
                        {exp.period}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-lg font-semibold text-[var(--color-text)] mb-2">
                      {exp.title}
                    </h3>

                    {/* Location */}
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-[var(--color-accent)]" />
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {exp.location}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>

          {/* Bottom Indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="absolute -bottom-2 left-[7px] md:left-1/2 md:-translate-x-1/2"
          >
            <div className="w-4 h-4 rounded-full bg-[var(--color-secondary)] flex items-center justify-center">
              <Briefcase className="w-2 h-2 text-white" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
