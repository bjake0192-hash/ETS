import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import DetailHero from "@/components/ui/DetailHero";
import CTA from "@/components/sections/CTA";
import Reveal from "@/components/ui/Reveal";
import { projects, getProject } from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return {
    title: `${project.title} | ETS Ltd`,
    description: project.overview,
    alternates: { canonical: `/projects/${project.slug}/` },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  const meta = [
    { label: "Location", value: project.location },
    { label: "Project Type", value: project.type },
    { label: "Project Value", value: project.value },
    { label: "Duration", value: project.duration },
  ];

  return (
    <main>
      <DetailHero
        eyebrow="Case Study"
        title={project.title}
        subtitle={`${project.location} · ${project.type}`}
        image={project.image}
        breadcrumbHref="/projects"
        breadcrumbLabel="Projects"
      />

      <section className="py-16 sm:py-24 bg-background border-t border-navy-900/10">
        <div className="container mx-auto px-6">
          <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-20">
            {meta.map((item) => (
              <div key={item.label} className="surface-card rounded-[1.5rem] border border-white/50 p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.26em] text-navy-900/45 mb-3">
                  {item.label}
                </p>
                <p className="text-lg sm:text-xl font-black text-navy-900 leading-tight">{item.value}</p>
              </div>
            ))}
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-start">
            <Reveal>
              <span className="text-electric-yellow font-black tracking-widest uppercase text-[10px] sm:text-sm mb-4 block">
                Overview
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy-900 tracking-tighter uppercase mb-6 leading-tight">
                The <span className="text-navy-900/55">Project</span>
              </h2>
              <p className="text-base sm:text-lg text-navy-900/70 leading-relaxed mb-8">
                {project.overview}
              </p>

              <div className="surface-card rounded-[2rem] border border-white/50 p-8 sm:p-10">
                <h3 className="text-xs font-black uppercase tracking-[0.26em] text-navy-900/45 mb-6">
                  Scope of Works
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.scope.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-electric-yellow shrink-0 mt-0.5" />
                      <span className="text-navy-900 text-sm font-bold uppercase tracking-wide">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-[2rem] bg-navy-900 p-8 sm:p-10 text-white">
                <span className="text-electric-yellow font-black tracking-widest uppercase text-[10px] sm:text-xs mb-4 block">
                  Outcome
                </span>
                <p className="text-white/80 leading-relaxed">{project.outcome}</p>
                <div className="mt-8 pt-8 border-t border-white/10">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 bg-electric-yellow text-white px-8 h-12 rounded-full font-black text-sm uppercase tracking-widest hover:bg-charcoal-800 transition-colors"
                  >
                    Discuss a Project
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#fbf8f4] border-t border-navy-900/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-electric-yellow font-black tracking-widest uppercase text-[10px] sm:text-sm mb-3 block">
                Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tighter uppercase">
                More <span className="text-navy-900/55">Projects</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-navy-900 hover:text-electric-yellow transition-colors"
            >
              All Projects
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group bg-white rounded-[1.75rem] overflow-hidden border border-navy-900/10 hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute inset-0 bg-navy-900/20 mix-blend-multiply z-10 transition-opacity group-hover:opacity-0" />
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-navy-900 uppercase tracking-wider">
                    {item.duration}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-electric-yellow font-black tracking-widest uppercase text-[10px] mb-2 block">
                    {item.type}
                  </span>
                  <h3 className="text-lg font-black text-navy-900 mb-2 leading-tight">{item.title}</h3>
                  <p className="text-navy-900/50 text-sm font-medium flex-1">{item.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
