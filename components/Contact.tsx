"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, Linkedin, Heart, Sparkles } from "lucide-react";

const contactInfo = [
  {
    label: "WhatsApp",
    value: "085640959396",
    href: "https://wa.me/6285640959396",
    icon: MessageCircle,
    color: "#25D366",
  },
  {
    label: "Email",
    value: "aqiilasahzan@gmail.com",
    href: "mailto:aqiilasahzan@gmail.com",
    icon: Mail,
    color: "#EA4335",
  },
  {
    label: "LinkedIn",
    value: "Sausan Aqiilah",
    href: "https://linkedin.com/in/sausan-aqiilah-252b642a6",
    icon: Linkedin,
    color: "#0A66C2",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section relative">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-primary)]/20 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-[var(--color-accent)] mb-4">
            <Sparkles className="w-4 h-4" />
            Let&apos;s Connect
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-[var(--color-text)]">
            Get In Touch
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text-secondary)] max-w-xl mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear
            from you. Let&apos;s create something amazing together!
          </p>
        </motion.div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl p-8 md:p-12 shadow-[var(--shadow-glass)]"
        >
          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {contactInfo.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white/50 hover:bg-white/80 transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <item.icon
                    className="w-7 h-7"
                    style={{ color: item.color }}
                  />
                </div>
                <span className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">
                  {item.label}
                </span>
                <span className="text-sm font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors duration-300">
                  {item.value}
                </span>
              </motion.a>
            ))}
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="grid md:grid-cols-3 gap-4"
          >
            <a
              href="https://wa.me/6285640959396"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#25D366] text-white font-medium hover:bg-[#20bd5a] transition-colors duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Me
            </a>
            <a
              href="mailto:aqiilasahzan@gmail.com"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[var(--color-text)] text-white font-medium hover:bg-[var(--color-accent)] transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
              Send Email
            </a>
            <a
              href="https://linkedin.com/in/sausan-aqiilah-252b642a6"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl border-2 border-[var(--color-accent)] text-[var(--color-text)] font-medium hover:bg-[var(--color-accent)] hover:text-white transition-colors duration-300"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
