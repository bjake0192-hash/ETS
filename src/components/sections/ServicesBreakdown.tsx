"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/content";

const featuredSlugs = [
  "commercial-installations",
  "industrial-electrical",
  "energy-efficiency",
  "testing-commissioning",
];

const featuredServices = featuredSlugs.flatMap((slug) => {
  const service = services.find((item) => item.slug === slug);
  return service ? [service] : [];
});

export default function ServicesBreakdown() {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveGalleryIndex((prev: number) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-background border-t border-navy-900/10">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-navy-900 tracking-tighter uppercase mb-6">Deep Technical <span className="text-electric-yellow">Capability</span></h2>
          <p className="text-lg text-navy-900/70 leading-relaxed">
            Our approach combines traditional engineering excellence with modern technology. 
            We don&apos;t just install systems; we design infrastructure that supports business 
            continuity, safety, and operational efficiency.
          </p>
        </div>

        <div className="space-y-32">
          {featuredServices.map((service, index) => (
            <div key={service.slug} className={`flex flex-col gap-12 lg:gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
              
              {/* Image Side */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute inset-0 bg-electric-yellow/20 rounded-[2rem] translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />
                <div className="aspect-[4/3] rounded-[2rem] overflow-hidden border border-navy-900/10 shadow-xl relative bg-navy-900/5">
                  <div className="absolute inset-0 bg-navy-900/10 mix-blend-multiply z-10 transition-opacity group-hover:opacity-0" />
                  {service.gallery ? (
                    <AnimatePresence mode="wait">
                      <motion.img 
                        key={activeGalleryIndex}
                        src={service.gallery[activeGalleryIndex]} 
                        alt={`${service.title} ${activeGalleryIndex + 1}`}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                        {service.gallery.map((_, i) => (
                          <div 
                            key={i} 
                            className={`h-1.5 transition-all duration-300 rounded-full ${i === activeGalleryIndex ? 'w-8 bg-electric-yellow' : 'w-2 bg-white/50'}`} 
                          />
                        ))}
                      </div>
                    </AnimatePresence>
                  ) : (
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <h3 className="text-3xl md:text-4xl font-black text-navy-900 mb-6 uppercase tracking-tight">{service.title}</h3>
                <p className="text-lg text-navy-900/70 leading-relaxed mb-8">
                  {service.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {service.capabilities.map((capability, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 size={20} className="text-electric-yellow shrink-0" />
                      <span className="text-navy-900 font-bold uppercase text-xs tracking-wider">{capability}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest text-navy-900 hover:text-electric-yellow transition-colors"
                >
                  Explore {service.title}
                  <ArrowUpRight size={16} />
                </Link>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
