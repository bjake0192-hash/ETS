"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

interface DetailHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  breadcrumbHref: string;
  breadcrumbLabel: string;
}

export default function DetailHero({
  eyebrow,
  title,
  subtitle,
  image,
  breadcrumbHref,
  breadcrumbLabel,
}: DetailHeroProps) {
  return (
    <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url('${image}')` }}
        />
        <div className="absolute inset-0 bg-navy-900/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/80 to-navy-900/50" />
        <div className="absolute inset-0 mesh-overlay opacity-20" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-4xl">
          <motion.nav
            variants={fadeUp}
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.28em] text-white/50 mb-6"
          >
            <Link href={breadcrumbHref} className="hover:text-electric-yellow transition-colors">
              {breadcrumbLabel}
            </Link>
            <ChevronRight size={14} className="text-white/30" />
            <span className="text-white/80 truncate">{title}</span>
          </motion.nav>

          <motion.div
            variants={fadeUp}
            className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-white/70 mb-6"
          >
            {eyebrow}
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black text-white leading-[1] sm:leading-[0.94] mb-6 tracking-[-0.04em] uppercase"
          >
            {title}
          </motion.h1>

          <motion.p variants={fadeUp} className="text-base sm:text-xl text-white/75 max-w-2xl leading-relaxed">
            {subtitle}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 w-24 sm:w-32 h-px bg-gradient-to-r from-electric-yellow via-electric-yellow/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
