"use client";

import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/sausanaqiilah",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/sausan-aqiilah-252b642a6",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:aqiilasahzan@gmail.com",
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer className="relative py-16 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/10 to-transparent" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Decorative Divider */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--color-primary)]" />
          <div className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--color-primary)]" />
        </div>

        {/* Footer Content */}
        <div className="text-center">
          {/* Logo */}
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <span className="font-heading text-2xl font-semibold text-[var(--color-text)]">
              Sausan<span className="text-[var(--color-accent)]">.</span>
            </span>
          </motion.a>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-[var(--color-text-secondary)] italic mb-8"
          >
            &ldquo;Creating technology with creativity and purpose.&rdquo;
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex items-center justify-center gap-4 mb-10"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl glass flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-white/80 transition-all duration-300"
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex items-center justify-center gap-2 text-sm text-[var(--color-text-secondary)]"
          >
            <span>Made with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Heart className="w-4 h-4 fill-[#E7B8A2] text-[#E7B8A2]" />
            </motion.span>
            <span>by Sausan Aqiilah</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="mt-4 text-xs text-[var(--color-text-secondary)]/60"
          >
            © {new Date().getFullYear()} All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
