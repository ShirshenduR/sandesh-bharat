import Link from "next/link";
import { LogoMark } from "@/components/brand/LogoMark";
import { Reveal } from "@/components/motion/Reveal";
import { Facebook, LinkedIn, Mail, Phone, Pin, XLogo } from "@/components/ui/icons";
import { site } from "@/lib/site";
import { FooterCta } from "./FooterCta";

const icons = { x: XLogo, facebook: Facebook, linkedin: LinkedIn };

const columns = [
  {
    title: "Company",
    links: [
      ["Home", "/"],
      ["About us", "/about"],
      ["Mission", "/mission"],
      ["Portfolio", "/portfolio"],
      ["Quality policy", "/quality-policy"],
    ],
  },
  {
    title: "Our services",
    links: [
      ["Web Design", "/services/web-design"],
      ["Web Development", "/services/web-development"],
      ["College Management", "/products/college-management"],
      ["School Management", "/products/school-management"],
      ["Contact", "/contact"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-line bg-sand">
      <div className="container-x pt-20">
        <FooterCta />

        <div className="grid gap-12 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <LogoMark className="h-11 w-auto" />
              <p className="display text-2xl">Sandesh Tech Soft</p>
            </div>
            <p className="mt-6 text-sm font-semibold">Client focus</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
              We are better than our peers because we listen. We make it our business to understand our client&rsquo;s business,
              objectives and needs, and we collaborate with them to find the best solutions that meet or exceed them.
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} className="lg:col-span-2" aria-label={column.title}>
              <p className="text-sm font-semibold">{column.title}</p>
              <ul className="mt-4 space-y-2.5 text-ink-soft">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="link-line">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <address className="not-italic lg:col-span-4">
            <p className="text-sm font-semibold">Reach us</p>
            <ul className="mt-4 space-y-3 text-ink-soft">
              <li className="flex gap-3">
                <Pin className="mt-1 h-4 w-4 shrink-0 text-orange" />
                <span>
                  {site.addressLines[0]}
                  <br />
                  {site.addressLines[1]}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-orange" />
                <a href={site.phoneHref} className="link-line">{site.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-orange" />
                <a href={`mailto:${site.email}`} className="link-line">{site.email}</a>
              </li>
            </ul>
            <ul className="mt-6 flex gap-2">
              {site.socials.map((social) => {
                const Icon = icons[social.icon];
                return (
                  <li key={social.href}>
                    <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} className="round-btn">
                      <Icon />
                    </a>
                  </li>
                );
              })}
            </ul>
          </address>
        </div>
      </div>

      <Reveal y={80} className="mt-16">
        <p className="footer-word" aria-hidden="true">
          SANDESH
        </p>
      </Reveal>

      <div className="border-t border-line bg-sand">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-muted md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name} All rights reserved.</p>
          <p>Website developers in Gorakhpur, Uttar Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
