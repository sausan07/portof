"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Wrench,
  Lightbulb,
  FileCode,
  Database,
  GitBranch,
  Github,
  Terminal,
  Users,
  MessageSquare,
  Puzzle,
  Braces,
  Layout,
  Cog,
  Sparkles,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    color: "#F6CFC7",
    skills: [
      { name: "HTML", icon: Braces },
      { name: "CSS", icon: Layout },
      { name: "JavaScript", icon: FileCode },
      { name: "Flutter", icon: Cog },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "#FFDCCF",
    skills: [
      { name: "Laravel", icon: Terminal },
      { name: "SQL", icon: Database },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "#E7B8A2",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: Github },
      { name: "Firebase", icon: Sparkles },
      { name: "VS Code", icon: Code2 },
    ],
  },
  {
    title: "Soft Skills",
    icon: Lightbulb,
    color: "#F6CFC7",
    skills: [
      { name: "Leadership", icon: Users },
      { name: "Teamwork", icon: Users },
      { name: "Public Speaking", icon: MessageSquare },
      { name: "Problem Solving", icon: Puzzle },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section relative">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-primary)]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--color-secondary)]/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-[var(--color-accent)] uppercase tracking-wider">
            What I do
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mt-2 text-[var(--color-text)]">
            Skills
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="glass rounded-3xl p-6 shadow-[var(--shadow-glass)] hover:shadow-[var(--shadow-hover)] transition-shadow duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: category.color }}
                >
                  <category.icon className="w-6 h-6 text-[var(--color-text)]" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-[var(--color-text)]">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: categoryIndex * 0.1 + skillIndex * 0.05,
                    }}
                    className="group flex items-center gap-3 p-3 rounded-xl bg-white/50 hover:bg-[var(--color-primary)]/20 transition-colors duration-300 cursor-default"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--color-secondary)]/50 flex items-center justify-center group-hover:bg-[var(--color-accent)]/30 transition-colors duration-300">
                      <skill.icon className="w-4 h-4 text-[var(--color-text)]" />
                    </div>
                    <span className="text-sm font-medium text-[var(--color-text)]">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
