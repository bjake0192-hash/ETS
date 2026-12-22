import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import DetailHero from "@/components/ui/DetailHero";
import CTA from "@/components/sections/CTA";
import Reveal from "@/components/ui/Reveal";
import { services, getService } from "@/lib/content";
import { iconMap } from "@/lib/icons";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) return {};

  return {
    title: `${service.title} | ETS Ltd`,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}/` },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const Icon = iconMap[service.icon];
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <main>
      <DetailHero
        eyebrow="Service"
        title={service.title}
        subtitle={service.tagline}
        image={service.image}
        breadcrumbHref="/services"
        breadcrumbLabel="Services"
      />

      <section className="py-16 sm:py-24 bg-background border-t border-navy-900/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-start">
            <Reveal>
              <span className="text-electric-yellow font-black tracking-widest uppercase text-[10px] sm:text-sm mb-4 block">
                Overview
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-navy-900 tracking-tighter uppercase mb-6 leading-tight">
                Engineering <span className="text-navy-900/55">Approach</span>
              </h2>
              <p className="text-base sm:text-lg text-navy-900/70 leading-relaxed">
                {service.description}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="surface-card rounded-[2rem] border border-white/50 p-8 sm:p-10">
                <div className="w-14 h-14 rounded-2xl bg-electric-yellow flex items-center justify-center mb-8 shadow-lg shadow-electric-yellow/20">
                  <Icon size={26} className="text-white" />
                </div>
                <h3 className="text-xs font-black uppercase tracking-[0.26em] text-navy-900/45 mb-6">
                  Key Capabilities
                </h3>
                <ul className="space-y-4">
                  {service.capabilities.map((capability) => (
                    <li key={capability} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-electric-yellow shrink-0 mt-0.5" />
                      <span className="text-navy-900 text-sm font-bold uppercase tracking-wide">
                        {capability}
                      </span>
                    </li>
                  ))}
                </ul>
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
                Explore More
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tighter uppercase">
                Related <span className="text-navy-900/55">Services</span>
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-navy-900 hover:text-electric-yellow transition-colors"
            >
              All Services
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => {
              const RelatedIcon = iconMap[item.icon];
              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group surface-card rounded-[1.75rem] border border-white/50 p-8 hover:border-electric-yellow transition-colors duration-500 flex flex-col"
                >
                  <div className="w-12 h-12 rounded-2xl bg-navy-900/5 group-hover:bg-electric-yellow flex items-center justify-center mb-6 transition-colors duration-500">
                    <RelatedIcon size={22} className="text-electric-yellow group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h3 className="text-lg font-black text-navy-900 mb-2">{item.title}</h3>
                  <p className="text-navy-900/60 text-sm leading-relaxed flex-1">{item.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-electric-yellow">
                    View Service
                    <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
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
