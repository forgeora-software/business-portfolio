import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { site } from "@/constants/site";

export const metadata: Metadata = site.metadata.pages.services;

export default function ServicesPage() {
  const { servicesPage, services, home } = site;

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#15231c] text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#b7f36b]/10 blur-3xl animate-float-slow" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-[22rem] w-[22rem] rounded-full bg-[#b7f36b]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-18 md:py-24 lg:px-10">
          <div className="hero-stagger-1 mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium tracking-wide text-[#d5e0d7] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#b7f36b]" />
            <span>{servicesPage.hero.eyebrow}</span>
          </div>

          <h1 className="hero-stagger-2 max-w-4xl text-[clamp(2.75rem,5.4vw,5.15rem)] font-medium leading-[0.98] tracking-[-0.045em]">
            {servicesPage.hero.headline[0]}
            <br />
            {servicesPage.hero.headline[1]}{" "}
            <span className="text-[#b7f36b]">{servicesPage.hero.highlightedHeadline}</span>
          </h1>

          <div className="hero-stagger-3 mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-7 text-[#c8d3ca] sm:text-lg sm:leading-8">
              {servicesPage.hero.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                className="inline-flex w-fit items-center gap-2.5 rounded-full bg-[#b7f36b] px-7 py-3.5 text-sm font-semibold text-[#15231c] shadow-lg shadow-[#b7f36b]/10 transition hover:-translate-y-0.5 hover:bg-white"
                href="/contact"
              >
                {servicesPage.hero.action} <span aria-hidden="true">↗</span>
              </Link>
              <Link
                className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
                href="/work"
              >
                Explore work <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-10">
        <Reveal>
          <div className="portfolio-card-grid motion-card-grid grid md:grid-cols-3">
            {services.map((service, index) => {
              const isHighlighted = index === 1;

              return (
                <article
                  className={`group flex min-h-[340px] flex-col rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-lg sm:p-9 ${
                    isHighlighted
                      ? "bg-[#ddecce] text-[#15231c]"
                      : "border border-[#e4e8df] bg-white"
                  }`}
                  key={service.number}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-full border border-[#15231c]/10 bg-white/70 px-3 py-1 text-xs font-semibold tracking-[0.08em] text-[#526648]">
                      {service.number} / {String(services.length).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#15231c] text-sm text-[#b7f36b] transition group-hover:rotate-45"
                    >
                      ✳
                    </span>
                  </div>

                  <h2 className="mt-10 text-3xl font-medium tracking-[-0.05em]">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[#536057]">
                    {service.description}
                  </p>

                  <div className="mt-auto pt-8">
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          className="rounded-full border border-[#15231c]/10 bg-white/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#48564d]"
                          key={tag}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      className="mt-6 inline-flex items-center gap-2 border-t border-[#15231c]/10 pt-4 text-xs font-semibold text-[#15231c] transition group-hover:text-[#526648]"
                      href="/contact"
                    >
                      Discuss {service.title.toLowerCase()} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="bg-[#eef1e9] py-16 md:py-24">
        <Reveal className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 grid gap-5 md:grid-cols-2 md:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">
                {servicesPage.processSection.eyebrow}
              </p>
              <h2 className="text-4xl font-medium tracking-[-0.065em] sm:text-5xl">
                {servicesPage.processSection.headline[0]}
                <br />
                {servicesPage.processSection.headline[1]}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#66716a] md:justify-self-end">
              {servicesPage.processSection.description}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {servicesPage.process.map((step, index) => (
              <article
                className="relative flex flex-col rounded-[1.5rem] border border-[#dce3d8] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#93c954]"
                key={step.number}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#15231c] text-xs font-semibold text-[#b7f36b]">
                    {step.number}
                  </span>
                  {index < servicesPage.process.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="chain-line-horizontal hidden h-0.5 flex-1 lg:block"
                    />
                  )}
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.04em]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#66716a]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-10">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">
                {home.technologySection.eyebrow}
              </p>
              <h2 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">
                {home.technologySection.headline[0]}{" "}
                {home.technologySection.headline[1]}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#66716a]">
              {home.technologySection.description}
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {home.technologySection.groups.map((group) => (
              <article
                className="rounded-[1.5rem] border border-[#e4e8df] bg-white p-6 transition duration-300 hover:-translate-y-0.5"
                key={group.name}
              >
                <h3 className="text-lg font-semibold tracking-[-0.03em]">
                  {group.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#66716a]">
                  {group.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <li
                      className="rounded-full border border-[#e4e8df] bg-[#f8f8f3] px-3 py-1 text-xs font-semibold text-[#48564d]"
                      key={tool}
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <Reveal className="rounded-[2rem] bg-[#b7f36b] px-8 py-12 sm:px-12 md:flex md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#3f5633]">
              {servicesPage.closing.eyebrow}
            </p>
            <h2 className="max-w-2xl text-4xl font-medium tracking-[-0.065em] sm:text-5xl">
              {servicesPage.closing.headline}
            </h2>
          </div>
          <Link
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#15231c] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#15231c] md:mt-0"
            href="/contact"
          >
            {servicesPage.closing.action} <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
