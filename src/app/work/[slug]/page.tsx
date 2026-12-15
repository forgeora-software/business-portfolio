import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { photoUrl, site } from "@/constants/site";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Case Study Not Found — ${site.brand.name} ${site.brand.descriptor}`,
    };
  }

  return {
    title: `${project.name} — ${site.brand.name} ${site.brand.descriptor}`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = getAllProjects().filter((p) => p.slug !== project.slug);

  return (
    <main>
      <section className="bg-[#15231c] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
          <Link
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#b7f36b] hover:text-white"
            href="/work"
          >
            <span aria-hidden="true">←</span> Back to all work
          </Link>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#c4d2c7]">
            {project.type}
          </p>
          <h1 className="max-w-4xl text-5xl font-medium leading-[0.94] tracking-[-0.075em] sm:text-6xl md:text-8xl">
            {project.name}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-[#d1d9d2]">
            {project.result}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-10">
        <div
          className="relative aspect-[16/9] overflow-hidden rounded-[2rem]"
          style={{ backgroundColor: project.color }}
        >
          <Image
            alt={project.alt}
            className="object-cover"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            src={photoUrl(project.image, 1600)}
          />
          <span className="absolute bottom-6 left-6 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-[#15231c] backdrop-blur">
            {project.label}
          </span>
        </div>

        <div className="mt-14 grid gap-10 border-b border-[#e4e8df] pb-14 md:grid-cols-[0.4fr_0.6fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">
              Key impact
            </p>
            <p className="mt-4 text-5xl font-semibold tracking-[-0.06em] text-[#15231c] sm:text-6xl">
              {project.metric}
            </p>
            <p className="mt-2 text-sm text-[#66716a]">{project.metricLabel}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">
              Overview
            </p>
            <p className="mt-4 text-lg leading-8 text-[#15231c]">
              {project.description}
            </p>
            <div className="mt-8">
              <Link
                className="inline-flex items-center gap-3 rounded-full bg-[#15231c] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#304239]"
                href="/contact"
              >
                Start a similar project <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-2xl font-medium tracking-[-0.05em]">More work</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {otherProjects.map((other) => (
              <Link
                className="group flex items-center justify-between rounded-[1.5rem] border border-[#e4e8df] bg-white p-6 transition hover:-translate-y-0.5"
                href={`/work/${other.slug}`}
                key={other.slug}
              >
                <div>
                  <p className="text-xs text-[#7c877f]">{other.type}</p>
                  <h3 className="mt-1 text-xl font-semibold tracking-[-0.04em]">
                    {other.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#66716a]">{other.result}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-lg transition group-hover:translate-x-1"
                >
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
