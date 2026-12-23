"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useState, type ChangeEvent, type ReactNode, type SyntheticEvent } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { ease } from "@/lib/ease";
import { site } from "@/lib/site";
import { validateEnquiry } from "@/lib/validation";

const interests = [
  "Website development",
  "Website redesign",
  "Software or .NET application",
  "School or college management",
  "Hospital management",
  "SEO and marketing",
  "Something else",
];

/** Builds a prefilled email to the support inbox — the form works without any backend. */
function buildMailto(values: { name: string; email: string; phone: string; interest: string; message: string }) {
  const subject = `Website enquiry — ${values.interest || "General"} — ${values.name}`;
  const lines = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "—"}`,
    `Interested in: ${values.interest || "—"}`,
    "",
    values.message,
  ];
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const defaultInterest = (searchParams.get("interest") ?? "").slice(0, 100);
  const empty = { name: "", email: "", phone: "", interest: "", message: "", website: "" };
  const [values, setValues] = useState({ ...empty, interest: defaultInterest });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [mailto, setMailto] = useState("");
  const options = defaultInterest && !interests.includes(defaultInterest) ? [defaultInterest, ...interests] : interests;

  const set =
    (key: keyof typeof empty) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [key]: value }));
      setErrors((current) => ({ ...current, [key]: "" }));
    };

  function submit(event: SyntheticEvent) {
    event.preventDefault();
    const check = validateEnquiry(values);
    if (check.spam) {
      setStatus("sent");
      return;
    }
    if (!check.ok) {
      setErrors(check.errors);
      return;
    }
    const href = buildMailto(values);
    setMailto(href);
    window.location.href = href;
    setStatus("sent");
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" ? (
        <motion.div
          key="sent"
          role="status"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex min-h-[28rem] flex-col items-center justify-center text-center"
        >
          <svg viewBox="0 0 64 64" className="h-20 w-20" aria-hidden="true">
            <motion.circle cx="32" cy="32" r="29" fill="none" stroke="#0a6cb0" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease }} />
            <motion.path d="m20 33 8 8 17-18" fill="none" stroke="#ee5b21" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5, ease }} />
          </svg>
          <h3 className="display mt-6 text-3xl">Your email is ready to send.</h3>
          <p className="mt-3 max-w-sm text-ink-soft">
            We opened your email app with the message addressed to {site.email}. Press send there to deliver it.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            {mailto && (
              <a href={mailto} className="btn btn-primary">
                <span className="btn-label">
                  <span>Open the email again</span>
                  <span aria-hidden="true">Open the email again</span>
                </span>
                <span className="btn-icon">
                  <ArrowUpRight />
                </span>
              </a>
            )}
            <button
              type="button"
              className="link-line font-semibold"
              onClick={() => {
                setValues({ ...empty, interest: defaultInterest });
                setErrors({});
                setMailto("");
                setStatus("idle");
              }}
            >
              Write another message
            </button>
          </div>
          <p className="mt-6 text-sm text-muted">
            No email app? Write to{" "}
            <a href={`mailto:${site.email}`} className="link-line font-semibold text-blue">
              {site.email}
            </a>{" "}
            or call{" "}
            <a href={site.phoneHref} className="link-line font-semibold text-blue">
              {site.phone}
            </a>
            .
          </p>
        </motion.div>
      ) : (
        <motion.form key="form" noValidate onSubmit={submit} exit={{ opacity: 0, y: -20 }} className="relative grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <Field id="name" label="Your name" error={errors.name}>
            <input id="name" autoComplete="name" placeholder=" " value={values.name} onChange={set("name")} aria-invalid={Boolean(errors.name)} />
          </Field>
          <Field id="email" label="Your email" error={errors.email}>
            <input id="email" type="email" autoComplete="email" placeholder=" " value={values.email} onChange={set("email")} aria-invalid={Boolean(errors.email)} />
          </Field>
          <Field id="phone" label="Phone (optional)" error={errors.phone}>
            <input id="phone" type="tel" autoComplete="tel" placeholder=" " value={values.phone} onChange={set("phone")} aria-invalid={Boolean(errors.phone)} />
          </Field>
          <Field id="interest" label="I am interested in">
            <select id="interest" value={values.interest} onChange={set("interest")}>
              <option value="">Choose a topic</option>
              {options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field id="message" label="Message" error={errors.message}>
              <textarea id="message" rows={4} placeholder=" " value={values.message} onChange={set("message")} aria-invalid={Boolean(errors.message)} />
            </Field>
          </div>
          {/* Honeypot: people never see this field, bots fill it in. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={set("website")} className="absolute -left-[9999px] h-0 w-0" />
          <div className="flex flex-col-reverse gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">This opens your email app with the message filled in — no account needed.</p>
            <button type="submit" className="btn btn-primary self-start">
              <span className="btn-label">
                <span>Send message</span>
                <span aria-hidden="true">Send message</span>
              </span>
              <span className="btn-icon">
                <ArrowUpRight />
              </span>
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <div className={`field ${error ? "has-error" : ""}`}>
        {children}
        <label htmlFor={id}>{label}</label>
      </div>
      {error && <p className="mt-1.5 text-sm text-orange-deep">{error}</p>}
    </div>
  );
}
