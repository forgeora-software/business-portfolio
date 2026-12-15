import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/constants/site";

export const metadata: Metadata = site.metadata.pages.contact;

export default function ContactPage() {
  const { contactPage, brand } = site;

  return (
    <main>
      <section className="bg-[#15231c] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-10">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#b7f36b]">{contactPage.hero.eyebrow}</p>
          <h1 className="max-w-4xl text-5xl font-medium leading-[0.94] tracking-[-0.075em] sm:text-6xl md:text-8xl">{contactPage.hero.headline} <span className="text-[#b7f36b]">{contactPage.hero.highlightedHeadline}</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#d1d9d2]">{contactPage.hero.description}</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[0.72fr_1.28fr] md:gap-20 md:py-20 lg:px-10">
        <aside>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">{contactPage.contactDetails.eyebrow}</p>
          <a className="mt-5 block text-xl font-semibold tracking-[-0.04em] hover:text-[#587e35]" href={`mailto:${brand.email}`}>{brand.email}</a>
          <a className="mt-2 block text-sm text-[#66716a] hover:text-[#15231c]" href={`tel:${brand.phoneLink}`}>{brand.phone}</a>
          <div className="mt-9 border-t border-[#e4e8df] pt-6"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#758078]">{contactPage.contactDetails.locationLabel}</p><p className="mt-2 text-sm text-[#15231c]">{brand.location[0]}<br />{brand.location[1]}</p></div>
          <div className="mt-7 border-t border-[#e4e8df] pt-6"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#758078]">{contactPage.contactDetails.responseLabel}</p><p className="mt-2 text-sm leading-6 text-[#66716a]">{contactPage.contactDetails.responseDescription}</p></div>
        </aside>
        <div className="rounded-[1.75rem] border border-[#e4e8df] bg-white p-6 sm:p-9">
          <h2 className="text-2xl font-medium tracking-[-0.05em]">{contactPage.form.title}</h2>
          <p className="mt-2 text-sm text-[#66716a]">{contactPage.form.description}</p>
          <ContactForm />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10"><div className="rounded-[1.5rem] bg-[#eef1e9] p-7 sm:p-9"><h2 className="text-xl font-semibold tracking-[-0.04em]">{contactPage.closing.title}</h2><p className="mt-2 text-sm leading-6 text-[#66716a]">{contactPage.closing.beforeWorkLink} <Link className="font-semibold text-[#15231c] underline underline-offset-4" href="/services">{contactPage.closing.servicesLink}</Link> {contactPage.closing.connector} <Link className="font-semibold text-[#15231c] underline underline-offset-4" href="/work">{contactPage.closing.workLink}</Link> {contactPage.closing.afterWorkLink}</p></div></section>
    </main>
  );
}
