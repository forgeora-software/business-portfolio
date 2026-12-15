import Link from "next/link";
import { site } from "@/constants/site";

export function SiteHeader() {
  return (
    <>
      <div className="bg-[#15231c] px-5 py-2.5 text-center text-xs font-medium tracking-wide text-white sm:text-sm">
        {site.navigation.announcement}{" "}
        <Link className="ml-1 text-[#b7f36b] underline underline-offset-4" href="/contact">{site.navigation.announcementLink}</Link>
      </div>
      <header className="sticky top-0 z-40 border-b border-[#e8ebe4] bg-[#f8f8f3]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3.5 sm:px-6 lg:px-10">
          <Link aria-label={`${site.brand.name} home`} className="flex items-center gap-2.5" href="/">
            <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b7f36b] text-lg font-black text-[#15231c]">{site.brand.mark}</span>
            <span className="text-[15px] font-bold tracking-[-0.05em]">{site.brand.name.toLowerCase()}<span className="font-normal text-[#718078]"> {site.brand.descriptor}</span></span>
          </Link>
          <nav aria-label={site.navigation.mainAriaLabel} className="order-3 flex w-full items-center justify-between gap-4 overflow-x-auto text-xs text-[#59665e] sm:justify-center sm:gap-7 sm:text-sm md:order-none md:w-auto md:gap-8">
            {site.navigation.links.map((link) => (
              <Link className="whitespace-nowrap py-2 transition hover:text-[#15231c]" href={link.href} key={link.href}>{link.label}</Link>
            ))}
          </nav>
          <Link className="inline-flex items-center gap-2 rounded-full bg-[#15231c] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#304239] sm:px-5 sm:py-3 sm:text-sm" href="/contact">
            {site.navigation.primaryAction} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
    </>
  );
}
