"use client";

import { useEffect } from "react";

export default function GlobalError({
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
    <html lang="en">
      <body className="bg-[#f8f8f3] text-[#17241f] antialiased">
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">
            Application error
          </p>
          <h1 className="text-4xl font-medium tracking-[-0.06em] sm:text-5xl">
            Something went wrong.
          </h1>
          <p className="mt-4 text-base leading-7 text-[#66716a]">
            An unexpected error occurred while rendering this page.
          </p>
          <div className="mt-8">
            <button
              className="inline-flex cursor-pointer items-center rounded-full bg-[#15231c] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#304239]"
              onClick={() => retry()}
              type="button"
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
