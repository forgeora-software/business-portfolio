import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { site, photoUrl } from "@/constants/site";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = site.metadata.pages.work;

export default function WorkPage() {
  const { workPage } = site;
  const projects = getAllProjects();

  return (
    <main>
      <section className="bg-[#ddecce]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#526648]">{workPage.hero.eyebrow}</p>
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <h1 className="text-5xl font-medium leading-[0.92] tracking-[-0.075em] sm:text-6xl md:text-8xl">{workPage.hero.headline[0]}<br />{workPage.hero.headline[1]} <span className="text-[#668d43]">{workPage.hero.highlightedHeadline}</span></h1>
            <p className="max-w-md text-lg leading-8 text-[#53634f]">{workPage.hero.description}</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-10">
        <div className="portfolio-card-stack motion-card-stack">
          {projects.map((project, index) => (
            <Reveal delay={index * 80} key={project.name}>
            <article className={`grid overflow-hidden rounded-[2rem] border border-[#e4e8df] bg-white transition duration-300 hover:-translate-y-0.5 md:grid-cols-2 ${index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""}`}>
              <div className="relative min-h-[300px] overflow-hidden md:min-h-[430px]" style={{ backgroundColor: project.color }}>
                <Image alt={project.alt} className="object-cover transition duration-500 hover:scale-[1.03]" fill sizes="(max-width: 768px) 100vw, 50vw" src={photoUrl(project.image, 1200)} />
                <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#15231c] backdrop-blur">{project.label}</span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#768178]">{project.type}</p>
                <h2 className="mt-4 text-3xl font-medium tracking-[-0.06em] sm:text-4xl">{project.name}</h2>
                <p className="mt-3 text-lg text-[#52624f]">{project.result}</p>
                <p className="mt-5 max-w-lg text-sm leading-7 text-[#66716a]">{project.description}</p>
                <div className="mt-8 flex items-end justify-between gap-4 border-t border-[#e5e8e1] pt-5">
                  <div>
                    <p className="text-3xl font-semibold tracking-[-0.06em]">{project.metric}</p>
                    <p className="mt-1 text-xs text-[#66716a]">{project.metricLabel}</p>
                  </div>
                  <Link className="inline-flex items-center gap-2 text-sm font-semibold text-[#15231c] transition hover:text-[#587e35]" href={`/work/${project.slug}`}>
                    Read case study <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10"><Reveal className="rounded-[2rem] bg-[#15231c] px-8 py-12 text-white sm:px-12 md:flex md:items-center md:justify-between"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#b7f36b]">{workPage.closing.eyebrow}</p><h2 className="text-3xl font-medium tracking-[-0.06em] sm:text-4xl">{workPage.closing.headline}</h2></div><Link className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#b7f36b] px-6 py-4 text-sm font-semibold text-[#15231c] transition hover:bg-white md:mt-0" href="/contact">{workPage.closing.action} ↗</Link></Reveal></section>
    </main>
  );
}
