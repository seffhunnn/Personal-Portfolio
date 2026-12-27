"use client";

import { useState, FormEvent } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const LIMITS = {
  nameMax: 100,
  emailMax: 254,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 2000,
} as const;

function sanitizeSingleLine(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function sanitizeMessage(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .slice(0, maxLength);
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const validate = () => {
    const next: Partial<FormState> = {};
    const name = sanitizeSingleLine(form.name, LIMITS.nameMax + 1);
    const email = sanitizeSingleLine(form.email, LIMITS.emailMax + 1);
    const subject = sanitizeSingleLine(form.subject, LIMITS.subjectMax + 1);
    const message = sanitizeMessage(form.message, LIMITS.messageMax + 1);

    if (!name) {
      next.name = "Please enter your name.";
    } else if (name.length > LIMITS.nameMax) {
      next.name = `Name must be ${LIMITS.nameMax} characters or fewer.`;
    }

    if (!email) {
      next.email = "Please enter your email address.";
    } else if (
      email.length > LIMITS.emailMax ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      next.email = "Please enter a valid email address.";
    }

    if (subject.length > LIMITS.subjectMax) {
      next.subject = `Subject must be ${LIMITS.subjectMax} characters or fewer.`;
    }

    if (!message || message.length < LIMITS.messageMin) {
      next.message = `Please share a short note (at least ${LIMITS.messageMin} characters).`;
    } else if (message.length > LIMITS.messageMax) {
      next.message = `Message must be ${LIMITS.messageMax} characters or fewer.`;
    }

    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Honeypot check: silently ignore automated submissions without hitting Web3Forms
    if (botcheck) {
      return;
    }

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitError(null);
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setSubmitError(
        process.env.NODE_ENV === "development"
          ? "Missing NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local. Add it and restart the Next.js dev server."
          : "Contact form is not configured right now. Please reach out directly via email."
      );
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const trimmedName = sanitizeSingleLine(form.name, LIMITS.nameMax);
    const trimmedEmail = sanitizeSingleLine(form.email, LIMITS.emailMax);
    const trimmedSubject = sanitizeSingleLine(form.subject, LIMITS.subjectMax);
    const trimmedMessage = sanitizeMessage(form.message, LIMITS.messageMax);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject || `Portfolio inquiry from ${trimmedName}`,
          message: trimmedMessage,
          from_name: "Portfolio Contact Form",
          botcheck,
        }),
      });

      const rawText = await response.text().catch(() => "");
      let data: { success?: boolean; message?: string } = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText) as { success?: boolean; message?: string };
        } catch {
          data = {};
        }
      }

      if (response.status === 429) {
        setSubmitError(
          process.env.NODE_ENV === "development" && data.message
            ? `Web3Forms 429: ${data.message}`
            : "You have reached the submission limit. Please wait before sending another message or email directly."
        );
        return;
      }

      if (!response.ok || !data.success) {
        const devFallback =
          process.env.NODE_ENV === "development"
            ? `Web3Forms error (HTTP ${response.status})${
                rawText ? `: ${rawText.slice(0, 180)}` : ""
              }`
            : "Unable to send your message right now. Please try again or email directly.";
        setSubmitError(data.message || devFallback);
        return;
      }

      // Reset form only after confirmed successful submission
      setSubmittedName(trimmedName.split(" ")[0]);
      setForm({ name: "", email: "", subject: "", message: "" });
      setBotcheck(false);
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Network error while sending your message. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="border-t border-b border-rule py-12">
        <div className="flex items-center gap-3 text-terracotta mb-4">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-terracotta/50">
            <Check size={13} strokeWidth={2} />
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.18em]">
            Message Sent
          </span>
        </div>
        <h3 className="font-display text-3xl font-medium tracking-[-0.02em] text-ink">
          Thank you, {submittedName}.
        </h3>
        <p className="mt-3 font-editorial text-[17px] leading-[1.6] text-ink-secondary max-w-[46ch]">
          Your note has been delivered directly to my inbox. I typically reply
          within 24–48 hours.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setSubmitError(null);
            }}
            className="editorial-link text-[13px] font-medium text-ink hover:text-terracotta cursor-pointer"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Web3Forms honeypot spam protection */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary mb-2"
          >
            Name <span className="text-terracotta">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={LIMITS.nameMax}
            autoComplete="name"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              if (submitError) setSubmitError(null);
            }}
            placeholder="Your name"
            className="w-full border-b border-rule-strong bg-transparent py-3 text-[15px] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none transition-colors"
          />
          {errors.name ? (
            <p className="mt-1.5 text-[12px] text-terracotta">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary mb-2"
          >
            Email <span className="text-terracotta">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={LIMITS.emailMax}
            autoComplete="email"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              if (submitError) setSubmitError(null);
            }}
            placeholder="you@example.com"
            className="w-full border-b border-rule-strong bg-transparent py-3 text-[15px] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none transition-colors"
          />
          {errors.email ? (
            <p className="mt-1.5 text-[12px] text-terracotta">{errors.email}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary mb-2"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={LIMITS.subjectMax}
          value={form.subject}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, subject: e.target.value }));
            if (errors.subject)
              setErrors((prev) => ({ ...prev, subject: undefined }));
            if (submitError) setSubmitError(null);
          }}
          placeholder="Subject of the idea or opportunity..."
          className="w-full border-b border-rule-strong bg-transparent py-3 text-[15px] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none transition-colors"
        />
        {errors.subject ? (
          <p className="mt-1.5 text-[12px] text-terracotta">{errors.subject}</p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary mb-2"
        >
          Message <span className="text-terracotta">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          minLength={LIMITS.messageMin}
          maxLength={LIMITS.messageMax}
          value={form.message}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message)
              setErrors((prev) => ({ ...prev, message: undefined }));
            if (submitError) setSubmitError(null);
          }}
          placeholder="Tell me a bit about what are you looking for..."
          className="w-full resize-none border-b border-rule-strong bg-transparent py-3 text-[15px] leading-[1.6] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none transition-colors"
        />
        {errors.message ? (
          <p className="mt-1.5 text-[12px] text-terracotta">{errors.message}</p>
        ) : null}
      </div>

      {submitError ? (
        <p role="alert" className="border-l-2 border-coral pl-3 text-[13px] text-coral">
          {submitError}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="group inline-flex w-fit items-center gap-2.5 bg-ink px-7 py-3 text-[13px] font-medium text-ivory transition-colors duration-300 hover:bg-terracotta cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed disabled:hover:bg-ink"
        >
          <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
          {isSubmitting ? (
            <Loader2 size={14} strokeWidth={1.8} className="animate-spin" />
          ) : (
            <ArrowUpRight
              size={14}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          )}
        </button>
      </div>
    </form>
  );
}
