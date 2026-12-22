import { Metadata } from "next";
import SubpageHero from "@/components/ui/SubpageHero";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Stats from "@/components/sections/Stats";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Commercial Projects Portfolio | ETS Ltd",
  description: "Explore our portfolio of commercial and industrial electrical engineering projects, from office fit-outs to logistics infrastructure.",
};

export default function ProjectsPage() {
  return (
    <main>
      <SubpageHero 
        title="OUR PORTFOLIO"
        subtitle="Showcasing our commitment to engineering excellence across the UK's most iconic commercial and industrial landmarks."
        imagePrompt="modern skyline with high-end commercial architecture and architectural lighting"
      />
      
      {/* Featured Projects Carousel (from homepage) */}
      <div className="pt-24 bg-background">
        <FeaturedProjects />
      </div>

      {/* Case Studies Grid */}
      <section className="py-32 bg-[#fbf8f4] border-t border-navy-900/10">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-electric-yellow font-black tracking-widest uppercase text-sm mb-4 block">Case Studies</span>
            <h2 className="text-4xl md:text-5xl font-black text-navy-900 tracking-tighter uppercase mb-6">Proven <span className="text-navy-900/60">Delivery</span></h2>
            <p className="text-lg text-navy-900/70 leading-relaxed">
              Explore our extensive track record of delivering complex electrical installations 
              on time and within budget, across a variety of demanding sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((study) => (
              <Link key={study.slug} href={`/projects/${study.slug}`} className="group bg-white rounded-3xl overflow-hidden border border-navy-900/10 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute inset-0 bg-navy-900/20 mix-blend-multiply z-10 transition-opacity group-hover:opacity-0" />
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-navy-900 uppercase tracking-wider">
                    {study.duration}
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-electric-yellow font-black tracking-widest uppercase text-xs mb-2 block">{study.type}</span>
                  <h3 className="text-xl font-black text-navy-900 mb-2 leading-tight">{study.title}</h3>
                  <p className="text-navy-900/50 text-sm font-medium mb-6">{study.location}</p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-navy-900/10">
                    <div>
                      <p className="text-[10px] text-navy-900/60 uppercase tracking-widest font-bold mb-1">Project Value</p>
                      <p className="text-navy-900 font-black">{study.value}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-navy-900/5 flex items-center justify-center group-hover:bg-electric-yellow transition-colors duration-300">
                      <ArrowUpRight size={18} className="text-navy-900 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Stats />
    </main>
  );
}
