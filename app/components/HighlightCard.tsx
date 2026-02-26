"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface HighlightCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  index: number;
}

export default function HighlightCard({ title, description, icon: Icon, index }: HighlightCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group relative rounded-2xl p-6 vintage-card corner-bracket transition-all duration-500 cursor-default"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#c9956a]/[0.04] to-transparent" />
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#c9956a]/15 to-[#c9956a]/5 flex items-center justify-center mb-5 group-hover:animate-pulse-glow transition-all duration-500">
          <Icon className="w-6 h-6 text-[#c9956a]" />
        </div>
        <h3 className="font-serif text-xl font-semibold text-[#1a0a2e] mb-3 group-hover:text-[#7c3aed] transition-colors duration-300">{title}</h3>
        <p className="text-[#4a1a6b]/70 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
