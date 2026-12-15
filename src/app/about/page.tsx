import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { site, photoUrl } from "@/constants/site";

export const metadata: Metadata = site.metadata.pages.about;

export default function AboutPage() {
  const { aboutPage, brand, home } = site;

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#15231c] text-white">
        <Image
          alt={aboutPage.hero.imageAlt}
          className="-z-20 object-cover opacity-20"
          fill
          priority
          sizes="100vw"
          src={photoUrl(aboutPage.hero.image, 1800)}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#15231c] via-[#15231c]/92 to-[#1b2e24]/70" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-[#b7f36b]/10 blur-3xl animate-float-slow" />

        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
          <div className="hero-stagger-1 mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium tracking-wide text-[#d5e0d7] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#b7f36b]" />
            <span>{aboutPage.hero.eyebrow}</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-[#b7f36b]">Est. {brand.founded}</span>
          </div>

          <h1 className="hero-stagger-2 max-w-4xl text-[clamp(2.6rem,5.2vw,5rem)] font-medium leading-[0.98] tracking-[-0.045em]">
            {aboutPage.hero.headline}{" "}
            <span className="text-[#b7f36b]">{aboutPage.hero.highlightedHeadline}</span>
          </h1>
          <p className="hero-stagger-3 mt-7 max-w-xl text-base leading-7 text-[#c8d3ca] sm:text-lg sm:leading-8">
            {aboutPage.hero.description}
          </p>
        </div>
      </section>

      <section aria-label="Company highlights" className="border-b border-[#e7e9e1] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-6 py-8 sm:grid-cols-4 lg:px-10">
          {home.stats.map(({ value, label }) => (
            <div className="text-center sm:border-r sm:border-[#e7e9e1] last:border-0" key={label}>
              <p className="text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">{value}</p>
              <p className="mt-1 text-xs text-[#738078]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-10">
        <Reveal className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div className="flex flex-col justify-between rounded-[1.75rem] border border-[#e4e8df] bg-white p-7 sm:p-9">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">
                {aboutPage.story.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-medium leading-tight tracking-[-0.055em] sm:text-4xl">
                {aboutPage.story.headline}
              </h2>
            </div>
            <div className="mt-8 border-t border-[#e7e9e1] pt-5 text-xs text-[#758078]">
              <p className="font-semibold text-[#15231c]">{brand.location[0]}</p>
              <p className="mt-0.5">{brand.location[1]}</p>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-5 text-base leading-8 text-[#5c6760] sm:text-lg sm:leading-8">
            {aboutPage.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-[#eef1e9] py-16 md:py-24">
        <Reveal className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-11">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">
              {aboutPage.valuesSection.eyebrow}
            </p>
            <h2 className="text-4xl font-medium tracking-[-0.065em] sm:text-5xl">
              {aboutPage.valuesSection.headline}
            </h2>
          </div>
          <div className="portfolio-card-grid motion-card-grid grid md:grid-cols-3">
            {aboutPage.values.map((value, index) => (
              <article
                className={`rounded-[1.5rem] p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-md sm:p-9 ${
                  index === 1 ? "bg-[#b7f36b]" : "border border-[#e2e6de] bg-white"
                }`}
                key={value.title}
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#15231c] text-xs font-semibold text-[#b7f36b]">
                  0{index + 1}
                </span>
                <h3 className="mt-8 text-2xl font-medium tracking-[-0.05em]">
                  {value.title}
                </h3>
                <p
                  className={`mt-3 text-sm leading-7 ${
                    index === 1 ? "text-[#2c3f26]" : "text-[#66716a]"
                  }`}
                >
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-10">
        <Reveal className="group grid gap-0 overflow-hidden rounded-[2rem] border border-[#dce2d7] bg-white md:grid-cols-[1fr_1fr] md:items-stretch">
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">
              {aboutPage.teamSection.eyebrow}
            </p>
            <h2 className="text-4xl font-medium tracking-[-0.065em] sm:text-5xl">
              {aboutPage.teamSection.headline[0]}
              <br />
              {aboutPage.teamSection.headline[1]}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#66716a]">
              {aboutPage.teamSection.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-[#15231c] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#304239]"
                href="/team"
              >
                {aboutPage.teamSection.action} <span aria-hidden="true">↗</span>
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-[#d6ddd3] px-6 py-3.5 text-sm font-semibold text-[#15231c] transition hover:border-[#15231c]"
                href="/work"
              >
                See our work <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="relative min-h-[300px] overflow-hidden md:min-h-[390px]">
            <Image
              alt={aboutPage.teamSection.imageAlt}
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              src={photoUrl(aboutPage.teamSection.image, 1000)}
            />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <Reveal className="rounded-[2rem] bg-[#b7f36b] px-8 py-12 sm:px-12 md:flex md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#3f5633]">
              {home.contactSection.eyebrow}
            </p>
            <h2 className="max-w-2xl text-4xl font-medium tracking-[-0.065em] sm:text-5xl">
              {home.contactSection.headline}
            </h2>
          </div>
          <Link
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#15231c] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#15231c] md:mt-0"
            href="/contact"
          >
            {home.contactSection.action} <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
