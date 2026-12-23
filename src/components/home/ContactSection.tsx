import { Suspense } from "react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { Mail, Phone, Pin } from "@/components/ui/icons";
import { site } from "@/lib/site";

const details = [
  { icon: Pin, label: "Our address", value: `${site.addressLines[0]}, ${site.addressLines[1]}`, href: "" },
  { icon: Mail, label: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
];

export function ContactSection() {
  return (
    <section id="contact" className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
      <Reveal className="lg:col-span-5">
        <p className="eyebrow">Contact</p>
        <h2 className="display mt-5 text-[clamp(2.3rem,4.6vw,4.1rem)]">Tell us what you are building.</h2>
        <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
          We offer a range of website packages and solutions for our clients, and all of them are reasonable and affordable.
        </p>
        <ul className="mt-10">
          {details.map((detail) => (
            <li key={detail.label} className="flex gap-4 border-t border-line py-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange-soft text-orange-deep">
                <detail.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm text-muted">{detail.label}</span>
                {detail.href ? (
                  <a href={detail.href} className="link-line font-semibold">
                    {detail.value}
                  </a>
                ) : (
                  <span className="font-semibold">{detail.value}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-7">
        <div className="rounded-[2rem] border border-line bg-white p-6 shadow-[0_40px_80px_-55px_rgba(16,26,44,0.5)] md:p-10">
          <Suspense fallback={<div className="min-h-[28rem]" aria-hidden="true" />}>
            <EnquiryForm />
          </Suspense>
        </div>
      </Reveal>
    </section>
  );
}
