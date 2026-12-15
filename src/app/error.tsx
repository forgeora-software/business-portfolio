"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[65vh] max-w-7xl flex-col justify-center px-6 py-24 lg:px-10">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">
        Something went wrong
      </p>
      <h1 className="max-w-3xl text-5xl font-medium leading-[0.95] tracking-[-0.075em] sm:text-6xl md:text-7xl">
        We hit an unexpected snag.
      </h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-[#66716a] sm:text-lg">
        Please try loading this section again. If the issue persists, let us
        know.
      </p>
      <div className="mt-9 flex flex-wrap gap-4">
        <button
          className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#15231c] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#304239]"
          onClick={() => retry()}
          type="button"
        >
          Try again
        </button>
        <Link
          className="inline-flex items-center gap-2 rounded-full border border-[#d6ddd3] px-6 py-4 text-sm font-semibold text-[#15231c] transition hover:border-[#15231c]"
          href="/"
        >
          Back to home <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}
