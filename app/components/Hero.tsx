"use client";

import Link from "next/link";
import { Calendar, MapPin, Feather, BookOpen, ScrollText, PenLine } from "lucide-react";
import { motion } from "framer-motion";
import Container from "./Container";
import FloatingParticles from "./FloatingParticles";
import { FloatingFeather, FloatingBook } from "./DecorativeSVGs";

const letterVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.5 + i * 0.05, duration: 0.6, ease: "easeOut" as const },
  }),
};

const title = "Sahithyotsav";

export default function Hero() {
  return (
    <section className="relative py-20 md:py-40 flex items-center justify-center overflow-hidden bg-[#0d0520]">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(201,149,106,0.08) 0%, transparent 60%)" }} />
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[10%] right-[15%] w-[250px] h-[250px] bg-[#7c3aed]/[0.08] rounded-full blur-[80px]" />
        <div className="absolute bottom-[20%] left-[10%] w-[300px] h-[200px] bg-[#c9956a]/[0.06] rounded-full blur-[100px]" />
        <div className="absolute top-[50%] left-[50%] w-[400px] h-[400px] bg-[#4a1a6b]/[0.12] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      </div>
      <FloatingParticles count={20} />
      <FloatingFeather className="absolute top-20 right-8 w-28 h-28 sm:w-36 sm:h-36" />
      <FloatingBook className="absolute bottom-28 left-6 w-28 h-24 sm:w-40 sm:h-32" />
      <PenLine className="absolute top-[35%] left-[8%] w-10 h-10 text-[#a855f7]/[0.1] rotate-[-20deg]" />
      <ScrollText className="absolute top-[25%] right-[12%] w-12 h-12 text-[#a855f7]/[0.1] rotate-[15deg]" />
      <Feather className="absolute bottom-[35%] right-[8%] w-8 h-8 text-[#a855f7]/[0.1] rotate-[30deg]" />
      <BookOpen className="absolute bottom-[15%] right-[25%] w-10 h-10 text-[#a855f7]/[0.08] rotate-[-10deg]" />
      <Container className="relative z-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="text-center max-w-4xl mx-auto">
          <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.6 }} className="inline-block px-5 py-2 mb-5 md:mb-8 text-sm font-medium text-black glass rounded-full tracking-wider uppercase">
            March 13 - 14, 2026
          </motion.span>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 leading-[1.1]">
            <span className="flex flex-wrap justify-center">
              {title.split("").map((char, i) => (
                <motion.span key={i} custom={i} variants={letterVariants} initial="hidden" animate="visible" className="text-gold-gradient inline-block" style={{ minWidth: char === " " ? "0.3em" : "auto" }}>
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }} className="font-serif text-xl sm:text-2xl md:text-3xl text-[#c9956a]/70 mb-4 italic">
            A Celebration of Literature
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.8 }} className="text-base sm:text-lg text-[#e9d5ff]/70 mb-5 md:mb-10 max-w-2xl mx-auto leading-relaxed">
            A two-day literary fest bringing together debates, poetry, discussions, and stories that inspire and transform.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.8 }} className="flex items-center justify-center gap-4 sm:gap-6 mb-5 md:mb-10">
            <div className="flex items-center gap-2 text-white">
              <Calendar size={18} className="text-[#e8b89a]" />
              <span className="text-sm font-semibold">13–14 March 2026</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 bg-[#c9956a]/60 rounded-full" />
            <div className="flex items-center gap-2 text-white">
              <MapPin size={18} className="text-[#e8b89a]" />
              <span className="text-sm font-semibold">CVR College Of Engineering</span>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 0.8 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/schedule" className="group relative w-full sm:w-auto px-8 py-3 md:py-4 overflow-hidden rounded-xl font-medium text-white transition-all duration-500 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              <div className="absolute inset-0 bg-gradient-to-r from-[#4a1a6b] to-[#7c3aed] transition-all duration-500 group-hover:from-[#5a2a7b] group-hover:to-[#9b5aff]" />
              <span className="relative z-10 flex items-center justify-center gap-2">View Schedule</span>
            </Link>
            <Link href="/register" className="group w-full sm:w-auto px-8 py-3 md:py-4 rounded-xl font-medium text-[#e8b89a] border-2 border-[#c9956a] hover:bg-[#c9956a] hover:text-[#1a0a2e] transition-all duration-300 text-center">
              Register Now
            </Link>
          </motion.div>
        </motion.div>
      </Container>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 1 }} className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-[#c9956a]/30 rounded-full flex justify-center">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} className="w-1.5 h-3 bg-gradient-to-b from-[#c9956a] to-[#a0704a] rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
}
