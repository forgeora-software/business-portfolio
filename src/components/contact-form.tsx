"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/constants/site";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const { form } = site.contactPage;
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState({ status: "submitting" });

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      topic: String(formData.get("topic") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message: data.error ?? "Something went wrong. Please try again.",
        });
        return;
      }

      formElement.reset();
      setSubmitState({
        status: "success",
        message:
          data.message ??
          "Thanks for reaching out. We’ll reply within two business days.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  }

  return (
    <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          {form.nameLabel}
          <input
            autoComplete="name"
            className="mt-2 w-full rounded-xl border border-[#dfe4dc] bg-[#fafbf8] px-4 py-3 text-sm outline-none transition placeholder:text-[#9ba49d] focus:border-[#789e56] focus:ring-2 focus:ring-[#b7f36b]/50"
            name="name"
            placeholder={form.namePlaceholder}
            required
          />
        </label>
        <label className="block text-sm font-medium">
          {form.emailLabel}
          <input
            autoComplete="email"
            className="mt-2 w-full rounded-xl border border-[#dfe4dc] bg-[#fafbf8] px-4 py-3 text-sm outline-none transition placeholder:text-[#9ba49d] focus:border-[#789e56] focus:ring-2 focus:ring-[#b7f36b]/50"
            name="email"
            placeholder={form.emailPlaceholder}
            required
            type="email"
          />
        </label>
      </div>
      <label className="block text-sm font-medium">
        {form.topicLabel}
        <select
          className="mt-2 w-full rounded-xl border border-[#dfe4dc] bg-[#fafbf8] px-4 py-3 text-sm text-[#536057] outline-none transition focus:border-[#789e56] focus:ring-2 focus:ring-[#b7f36b]/50"
          defaultValue=""
          name="topic"
          required
        >
          <option disabled value="">
            {form.topicPlaceholder}
          </option>
          {form.topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        {form.messageLabel}
        <textarea
          className="mt-2 min-h-36 w-full resize-y rounded-xl border border-[#dfe4dc] bg-[#fafbf8] px-4 py-3 text-sm outline-none transition placeholder:text-[#9ba49d] focus:border-[#789e56] focus:ring-2 focus:ring-[#b7f36b]/50"
          name="message"
          placeholder={form.messagePlaceholder}
          required
        />
      </label>

      {submitState.status === "error" && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {submitState.message}
        </p>
      )}

      {submitState.status === "success" && (
        <p className="rounded-xl border border-[#c3dfb0] bg-[#eef7e6] px-4 py-3 text-sm text-[#26352b]" role="status">
          {submitState.message}
        </p>
      )}

      <button
        className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#15231c] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#304239] disabled:cursor-not-allowed disabled:opacity-60"
        disabled={submitState.status === "submitting"}
        type="submit"
      >
        {submitState.status === "submitting" ? "Sending..." : form.submit}{" "}
        <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
