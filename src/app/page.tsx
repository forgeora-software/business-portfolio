import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { site, photoUrl } from "@/constants/site";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = site.metadata.pages.home;

export default function Home() {
  const { home, services } = site;
  const projects = getAllProjects();

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#15231c] text-white">
        <div className="absolute inset-0 -z-10">
          <Image alt="" className="object-cover opacity-20" fill priority sizes="100vw" src={photoUrl(home.hero.image, 1800)} />
          <div className="absolute inset-0 bg-gradient-to-br from-[#15231c] via-[#15231c]/95 to-[#1b2e24]/80" />
          <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[#b7f36b]/10 blur-3xl animate-float-slow" />
          <div className="pointer-events-none absolute -bottom-32 left-1/4 h-[24rem] w-[24rem] rounded-full bg-[#b7f36b]/5 blur-3xl animate-float-slow" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <div className="hero-stagger-1 mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium tracking-wide text-[#d5e0d7] backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b7f36b] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b7f36b]" />
              </span>
              <span>{home.hero.eyebrow}</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-[#b7f36b]">{home.hero.establishedLabel} {site.brand.founded}</span>
            </div>

            <h1 className="hero-stagger-2 text-[clamp(2.75rem,5.4vw,5.15rem)] font-medium leading-[0.98] tracking-[-0.045em] text-white">
              {home.hero.headline[0]}
              <br />
              {home.hero.headline[1]}{" "}
              <span className="text-[#b7f36b]">{home.hero.highlightedHeadline}</span>
            </h1>

            <p className="hero-stagger-3 mt-6 max-w-lg text-base leading-7 text-[#c8d3ca] sm:text-lg sm:leading-8">
              {home.hero.description}
            </p>

            <div className="hero-stagger-4 mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                className="inline-flex items-center gap-2.5 rounded-full bg-[#b7f36b] px-7 py-3.5 text-sm font-semibold text-[#15231c] shadow-lg shadow-[#b7f36b]/10 transition hover:-translate-y-0.5 hover:bg-white"
                href="/contact"
              >
                {home.hero.primaryAction}
                <span aria-hidden="true">↗</span>
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
                href="/work"
              >
                {home.hero.secondaryAction}
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-xs font-medium tracking-wider text-[#b7c4ba]">
              <span className="uppercase tracking-[0.14em] text-[#8fa094]">Core stack</span>
              {home.technology.names.slice(0, 3).map((name) => (
                <span className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#d8e2da]" key={name}>
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-stagger-3 relative">
            <div className="overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/[0.06] p-3 shadow-2xl backdrop-blur-md transition duration-500 hover:border-white/25">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                <Image
                  alt={home.hero.cardImageAlt}
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  src={photoUrl(home.hero.cardImage, 1000)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15231c]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#15231c]/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b7f36b] backdrop-blur-sm">
                    {home.hero.cardBadge}
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#b7f36b] p-4 text-[#15231c]">
                  <p className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                    {home.hero.cardMetric}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#2c3f26]">
                    {home.hero.cardCaption}
                  </p>
                </div>
                <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#15231c]/60 p-4 text-white">
                  <p className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                    {home.stats[1].value}
                  </p>
                  <p className="mt-1 text-xs text-[#c4d2c7]">
                    {home.stats[1].label} · {home.stats[3].value} {home.stats[3].label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Company highlights" className="border-b border-[#e7e9e1] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-7 px-6 py-9 sm:grid-cols-4 lg:px-10">
          {home.stats.map(({ value, label }) => <div className="text-center sm:border-r sm:border-[#e7e9e1] last:border-0" key={label}><p className="text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">{value}</p><p className="mt-1 text-xs text-[#738078]">{label}</p></div>)}
        </div>
      </section>

      <section aria-labelledby="regions-heading" className="bg-white py-24 md:py-28">
        <Reveal className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">{home.regionsSection.eyebrow}</p>
            <h2 className="text-4xl font-medium leading-[1.03] tracking-[-0.065em] sm:text-5xl md:text-6xl" id="regions-heading">{home.regionsSection.headline[0]}<br />{home.regionsSection.headline[1]}</h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-[#66716a] sm:text-base">{home.regionsSection.description}</p>
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#8a958d]">{home.regionsSection.reachLabel}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {home.regionsSection.regions.map((region) => <li className="rounded-full border border-[#e4e8df] bg-[#f8f8f3] px-4 py-2 text-xs font-semibold text-[#48564d]" key={region}>{region}</li>)}
              </ul>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-[#e4e8df] bg-[#f3f5ef] p-5 sm:p-8">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#758078]">Global collaboration</p>
              <span className="rounded-full bg-[#b7f36b] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#26352b]">12 countries</span>
            </div>
            <svg aria-labelledby="world-map-title world-map-description" className="h-auto w-full" fill="none" role="img" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
              <title id="world-map-title">Illustrative map showing our work across multiple regions</title>
              <desc id="world-map-description">A simplified world map with highlighted connection points across the Americas, Europe and Middle East, and Asia Pacific.</desc>
              <g fill="#dce3d8">
                <path d="m95 106 27-30 47-15 37 13 18 28-9 20 22 13-8 26-31 10-12 27-29 10-19 37-21-7-12-33-25-20-14-33 13-29-12-17 13-20-5-20Z" />
                <path d="m222 235 27 8 20 27-7 34-19 34-7 43-18 4-13-32-16-27 5-38-12-25 19-15Z" />
                <path d="m356 96 26-20 41 3 18 18 32 4 23 24-4 22-26 11-6 28-23 15-16 32-21-6-8-30-24-14-9-28-23-18-1-25 21-16Z" />
                <path d="m419 212 25-7 22 15 17 39-6 45-23 43-22-10-14-35-19-25 2-37 18-28Z" />
                <path d="m481 93 37-20 56 7 34 18 54 8 35 25-13 25-39 5-22 27-33-5-21 21-30-11-30 12-17-22-35-8-9-28 14-22-18-20 17-12Z" />
                <path d="m657 275 27-12 35 13 15 24-18 23-33 2-26-18-9-19 9-13Z" />
                <path d="m289 76 8-9 11 5-3 13-12 4-4-13Z" />
              </g>
              <g stroke="#9cac9d" strokeDasharray="5 7" strokeWidth="2">
                <path d="M185 147C269 96 316 103 391 116" />
                <path d="M397 116C454 119 490 141 529 161" />
                <path d="M405 123C376 179 350 222 256 281" />
                <path d="M418 117C495 94 559 107 621 145" />
              </g>
              <g fill="#15231c" stroke="#f3f5ef" strokeWidth="7">
                <circle cx="185" cy="147" r="10" />
                <circle cx="391" cy="116" r="10" />
                <circle cx="454" cy="145" r="10" />
                <circle cx="529" cy="161" r="10" />
                <circle cx="621" cy="145" r="10" />
                <circle cx="256" cy="281" r="10" />
              </g>
              <circle cx="391" cy="116" r="17" stroke="#b7f36b" strokeWidth="3" />
            </svg>
            <p className="mt-3 border-t border-[#dce3d8] pt-4 text-xs font-semibold text-[#66716a]">{home.regionsSection.countriesReached}</p>
          </div>
        </Reveal>
      </section>

      <section aria-label={home.technology.label} className="border-b border-[#e7e9e1] bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-7 md:flex-row md:justify-between lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#79837c]">{home.technology.label}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-bold tracking-[-0.04em] text-[#68736c] sm:gap-x-11">{home.technology.names.map((name) => <span key={name}>{name}</span>)}</div>
        </div>
      </section>

      <section aria-labelledby="technology-heading" className="mx-auto max-w-7xl px-6 py-24 md:py-28 lg:px-10">
        <Reveal>
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">{home.technologySection.eyebrow}</p>
          <h2 className="text-4xl font-medium leading-[1.03] tracking-[-0.065em] sm:text-5xl md:text-6xl" id="technology-heading">{home.technologySection.headline[0]}<br />{home.technologySection.headline[1]}</h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#66716a] sm:text-base">{home.technologySection.description}</p>
        </div>
        <div className="portfolio-card-grid motion-card-grid grid md:grid-cols-3">
          {home.technologySection.groups.map((group, index) => (
            <article className={`rounded-[1.5rem] p-7 transition duration-300 hover:-translate-y-1 sm:p-8 ${index === 1 ? "bg-[#ddecce]" : "border border-[#e4e8df] bg-white"}`} key={group.name}>
              <h3 className="text-xl font-semibold tracking-[-0.05em]">{group.name}</h3>
              <p className="mt-3 min-h-12 text-sm leading-6 text-[#66716a]">{group.description}</p>
              <ul aria-label={`${group.name} technologies`} className="mt-6 flex flex-wrap gap-2">
                {group.tools.map((tool) => <li className="rounded-full border border-[#15231c]/10 px-3 py-1.5 text-xs font-semibold text-[#48564d]" key={tool}>{tool}</li>)}
              </ul>
            </article>
          ))}
        </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-28 lg:px-10" id="services">
        <Reveal>
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">{home.servicesSection.eyebrow}</p><h2 className="max-w-xl text-4xl font-medium leading-[1.03] tracking-[-0.065em] sm:text-5xl md:text-6xl">{home.servicesSection.headline[0]}<br />{home.servicesSection.headline[1]}</h2></div>
          <Link className="inline-flex items-center gap-2 text-sm font-semibold" href="/services">{home.servicesSection.action} <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="portfolio-card-grid motion-card-grid grid md:grid-cols-3">
          {services.map((service, index) => (
            <Link className={`group flex min-h-[280px] flex-col rounded-[1.5rem] p-7 transition hover:-translate-y-1 sm:p-8 ${index === 1 ? "bg-[#ddecce]" : "border border-[#e4e8df] bg-white"}`} href="/services" key={service.number}>
              <div className="flex justify-between text-xs font-semibold tracking-[0.12em] text-[#768178]"><span>{service.number} / {String(services.length).padStart(2, "0")}</span><span className="transition group-hover:translate-x-1">↗</span></div>
              <h3 className="mt-10 text-2xl font-medium tracking-[-0.05em]">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#66716a]">{service.description}</p>
              <p className="mt-auto pt-7 text-[10px] font-semibold tracking-[0.11em] text-[#7d887f]">{service.tags.join(" · ")}</p>
            </Link>
          ))}
        </div>
        </Reveal>
      </section>

      <section aria-labelledby="agile-heading" className="bg-[#eef1e9] py-24 md:py-28">
        <Reveal className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">{home.agileSection.eyebrow}</p>
            <h2 className="text-4xl font-medium leading-[1.03] tracking-[-0.065em] sm:text-5xl md:text-6xl" id="agile-heading">{home.agileSection.headline[0]}<br />{home.agileSection.headline[1]}</h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#66716a] sm:text-base">{home.agileSection.description}</p>
          </div>
          <div className="motion-card-grid grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-6">
            {home.agileSection.phases.map((phase, index) => (
              <article className={`flex aspect-square w-full max-w-[190px] flex-col items-center justify-center rounded-full border px-4 py-5 text-center transition hover:-translate-y-1 sm:px-5 ${index === 2 ? "border-[#15231c] bg-[#15231c] text-white" : "border-[#dce2d7] bg-white"}`} key={phase.number}>
                <p className={`text-[10px] font-semibold tracking-[0.15em] ${index === 2 ? "text-[#b7f36b]" : "text-[#8a958d]"}`}>PHASE {phase.number}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-[-0.05em] sm:text-xl">{phase.title}</h3>
                <p className={`mt-2 max-w-[145px] text-xs leading-5 ${index === 2 ? "text-[#d1d9d2]" : "text-[#66716a]"}`}>{phase.description}</p>
              </article>
            ))}
          </div>
          <p className="mt-9 text-center text-xs font-semibold uppercase tracking-[0.12em] text-[#758078]">Then we learn, adapt, and begin the next cycle <span aria-hidden="true">↻</span></p>
        </Reveal>
      </section>

      <section aria-labelledby="why-choose-us-heading" className="mx-auto max-w-7xl px-6 py-24 md:py-28 lg:px-10">
        <Reveal>
        <div className="mb-12 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">{home.whyChooseUsSection.eyebrow}</p>
            <h2 className="text-4xl font-medium leading-[1.03] tracking-[-0.065em] sm:text-5xl md:text-6xl" id="why-choose-us-heading">{home.whyChooseUsSection.headline[0]}<br />{home.whyChooseUsSection.headline[1]}</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[#66716a] md:justify-self-end sm:text-base">{home.whyChooseUsSection.description}</p>
        </div>
        <div className="portfolio-card-grid motion-card-grid grid sm:grid-cols-2 lg:grid-cols-4">
          {home.whyChooseUsSection.reasons.map((reason, index) => (
            <article className={`flex min-h-[250px] flex-col rounded-[1.5rem] p-7 transition duration-300 hover:-translate-y-1 sm:p-8 ${index === 1 ? "bg-[#b7f36b]" : "border border-[#e4e8df] bg-white"}`} key={reason.number}>
              <span className="text-xs font-semibold tracking-[0.12em] text-[#768178]">{reason.number} / {String(home.whyChooseUsSection.reasons.length).padStart(2, "0")}</span>
              <h3 className="mt-10 text-xl font-semibold leading-tight tracking-[-0.05em]">{reason.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#66716a]">{reason.description}</p>
            </article>
          ))}
        </div>
        </Reveal>
      </section>

      <section aria-labelledby="partnership-heading" className="bg-[#15231c] py-24 text-white md:py-28">
        <Reveal className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 md:grid-cols-[1fr_0.9fr] md:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#b7f36b]">{home.partnershipSection.eyebrow}</p>
              <h2 className="text-4xl font-medium leading-[1.03] tracking-[-0.065em] sm:text-5xl md:text-6xl" id="partnership-heading">{home.partnershipSection.headline[0]}<br />{home.partnershipSection.headline[1]}</h2>
            </div>
            <div>
              <p className="max-w-xl text-sm leading-7 text-[#c3cdc5] sm:text-base">{home.partnershipSection.description}</p>
              <Link className="mt-6 inline-flex items-center gap-2 border-b border-white/40 pb-2 text-sm font-semibold hover:border-[#b7f36b] hover:text-[#b7f36b]" href="/contact">{home.partnershipSection.action} <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="motion-card-grid mt-12 grid gap-4 md:grid-cols-3">
            {home.partnershipSection.principles.map((principle, index) => (
              <article className={`rounded-[1.5rem] p-7 sm:p-8 ${index === 1 ? "bg-[#b7f36b] text-[#15231c]" : "border border-white/15 bg-white/5"}`} key={principle.title}>
                <span className={`text-xs font-semibold tracking-[0.12em] ${index === 1 ? "text-[#536b3f]" : "text-[#b7f36b]"}`}>0{index + 1}</span>
                <h3 className="mt-8 text-xl font-semibold tracking-[-0.05em]">{principle.title}</h3>
                <p className={`mt-3 text-sm leading-6 ${index === 1 ? "text-[#36452f]" : "text-[#c3cdc5]"}`}>{principle.description}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-[#eef1e9] py-24 md:py-28" id="work">
        <Reveal className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-11 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">{home.workSection.eyebrow}</p><h2 className="text-4xl font-medium tracking-[-0.065em] sm:text-5xl">{home.workSection.headline}</h2></div>
            <Link className="inline-flex items-center gap-2 text-sm font-semibold" href="/work">{home.workSection.action} <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="portfolio-card-grid motion-card-grid grid md:grid-cols-3">
            {projects.map((project) => (
              <Link className="group overflow-hidden rounded-[1.5rem] bg-white" href={`/work/${project.slug}`} key={project.name}>
                <div className="relative aspect-[1.18/1] overflow-hidden" style={{ backgroundColor: project.color }}><Image alt={project.alt} className="object-cover transition duration-500 group-hover:scale-105" fill sizes="(max-width: 768px) 100vw, 33vw" src={photoUrl(project.image, 800)} /><span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold">{project.label}</span></div>
                <div className="p-6"><p className="text-xs text-[#7c877f]">{project.type}</p><h3 className="mt-2 text-xl font-semibold tracking-[-0.04em]">{project.name}</h3><p className="mt-1 text-sm text-[#66716a]">{project.result}</p></div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="partner-voices-heading" className="mx-auto max-w-7xl px-6 py-24 md:py-28 lg:px-10">
        <Reveal className="rounded-[2rem] bg-[#b7f36b] px-8 py-10 sm:px-12 sm:py-14">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#3f5633]">{home.partnerVoicesSection.eyebrow}</p>
          <div className="grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
            <h2 className="text-4xl font-medium leading-[1.03] tracking-[-0.065em] sm:text-5xl" id="partner-voices-heading">{home.partnerVoicesSection.headline}</h2>
            <div>
              <p className="text-lg leading-8 text-[#30402d]">{home.partnerVoicesSection.description}</p>
              <p className="mt-5 text-xs text-[#536b3f]">{home.partnerVoicesSection.note}</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-28 lg:px-10">
        <Reveal className="grid overflow-hidden rounded-[2rem] bg-[#15231c] text-white md:grid-cols-[1fr_0.9fr]">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#b7f36b]">{home.aboutSection.eyebrow}</p>
            <h2 className="text-4xl font-medium leading-[1.04] tracking-[-0.06em] sm:text-5xl">{home.aboutSection.headline[0]}<br />{home.aboutSection.headline[1]}</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#c3cdc5]">{home.aboutSection.description}</p>
            <Link className="mt-8 inline-flex w-fit items-center gap-2 border-b border-white/40 pb-2 text-sm font-semibold hover:border-[#b7f36b] hover:text-[#b7f36b]" href="/about">{home.aboutSection.aboutAction} <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="relative min-h-[320px] sm:min-h-[400px]"><Image alt={home.aboutSection.imageAlt} className="object-cover" fill sizes="(max-width: 768px) 100vw, 45vw" src={photoUrl(home.aboutSection.image, 1000)} /><div className="absolute inset-0 bg-gradient-to-t from-[#15231c]/40 to-transparent" /><Link className="absolute bottom-6 right-6 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#15231c] transition hover:bg-[#b7f36b]" href="/team">{home.aboutSection.teamAction} ↗</Link></div>
        </Reveal>
      </section>

      <section aria-labelledby="faq-heading" className="bg-[#eef1e9] py-24 md:py-28">
        <Reveal className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">{home.faqSection.eyebrow}</p>
            <h2 className="text-4xl font-medium leading-[1.03] tracking-[-0.065em] sm:text-5xl" id="faq-heading">{home.faqSection.headline}</h2>
          </div>
          <div className="divide-y divide-[#d6ddd3] border-y border-[#d6ddd3]">
            {home.faqSection.questions.map((item) => (
              <details className="group py-5" key={item.question}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold tracking-[-0.03em] marker:content-none">
                  {item.question}
                  <span aria-hidden="true" className="text-xl font-normal text-[#66716a] transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pt-4 pr-8 text-sm leading-7 text-[#66716a]">{item.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <Reveal className="rounded-[2rem] bg-[#b7f36b] px-8 py-12 sm:px-12 sm:py-16 md:flex md:items-end md:justify-between">
          <div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#3f5633]">{home.contactSection.eyebrow}</p><h2 className="max-w-2xl text-4xl font-medium leading-[1.02] tracking-[-0.07em] sm:text-5xl md:text-6xl">{home.contactSection.headline}</h2></div>
          <Link className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#15231c] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#15231c] md:mt-0" href="/contact">{home.contactSection.action} <span aria-hidden="true">↗</span></Link>
        </Reveal>
      </section>
    </main>
  );
}
