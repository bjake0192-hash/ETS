import { Metadata } from "next";
import Link from "next/link";
import SubpageHero from "@/components/ui/SubpageHero";
import CTA from "@/components/sections/CTA";
import { sectors } from "@/lib/content";
import { iconMap } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Specialist Sectors | ETS Ltd",
  description: "Specialized electrical engineering solutions for offices, industrial, healthcare, education, and retail sectors.",
};

export default function SectorsPage() {
  return (
    <main>
      <SubpageHero 
        title="SPECIALIZED SECTORS"
        subtitle="Tailored electrical infrastructure for a diverse range of industries, each with its own unique engineering requirements."
        imagePrompt="modern healthcare facility and university building architecture commercial"
      />
      
      {/* Sector Deep Dive */}
      <section className="py-16 sm:py-24 lg:py-32 bg-background border-t border-navy-900/10">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <span className="text-electric-yellow font-black tracking-widest uppercase text-[10px] sm:text-sm mb-4 block">Industry Expertise</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy-900 tracking-tighter uppercase mb-6 leading-tight">Cross-Sector <span className="text-navy-900/60">Capability</span></h2>
            <p className="text-base sm:text-lg text-navy-900/70 leading-relaxed">
              We understand that every sector has distinct operational demands, compliance standards, 
              and working environments. Our specialized teams are trained to adapt to these unique requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
             {sectors.map((sector) => {
               const Icon = iconMap[sector.icon];
               return (
               <Link key={sector.slug} href={`/sectors/${sector.slug}`} className="group relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden min-h-[450px] sm:min-h-[500px] flex flex-col justify-end">
                  {/* Background Image */}
                  <img 
                    src={sector.image} 
                    alt={sector.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  
                  {/* Gradients */}
                  <div className="absolute inset-0 bg-navy-900/40 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/80 to-transparent" />
                  
                  {/* Content */}
                  <div className="relative z-10 p-6 sm:p-8 lg:p-12">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-electric-yellow rounded-xl sm:rounded-2xl flex items-center justify-center mb-6 sm:mb-8 shadow-xl -translate-y-2 sm:-translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <Icon size={32} className="text-white scale-75 sm:scale-100" />
                    </div>
                    
                    <h4 className="text-electric-yellow font-black uppercase tracking-widest text-[10px] sm:text-xs mb-3">{sector.subtitle}</h4>
                    <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 leading-tight">{sector.title}</h3>
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
                      {sector.description}
                    </p>
                    
                    <ul className="space-y-2 sm:space-y-3">
                      {sector.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 bg-electric-yellow rounded-full mt-1.5 sm:mt-2 shrink-0" />
                          <span className="text-white/90 text-xs sm:text-sm font-medium">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
               </Link>
               );
             })}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
