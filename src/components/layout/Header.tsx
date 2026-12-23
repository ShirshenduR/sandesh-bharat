"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/brand/LogoMark";
import { Button } from "@/components/ui/Button";
import { ChevronDown, Mail, Phone } from "@/components/ui/icons";
import { ease } from "@/lib/ease";
import { companyLinks, packageLinks, productLinks, serviceGroups, site, type NavLink } from "@/lib/site";

type MenuKey = "services" | "products" | "packages" | "company";

const nav: { label: string; href: string; menu?: MenuKey }[] = [
  { label: "Work", href: "/portfolio" },
  { label: "Services", href: "/services", menu: "services" },
  { label: "Products", href: "/products", menu: "products" },
  { label: "Packages", href: "/packages", menu: "packages" },
  { label: "Company", href: "/about", menu: "company" },
  { label: "Contact", href: "/contact" },
];

const mobileLinks: Record<MenuKey, NavLink[]> = {
  services: [{ title: "All services", href: "/services" }, ...serviceGroups.flatMap((g) => g.links)],
  products: [{ title: "All products", href: "/products" }, ...productLinks],
  packages: [{ title: "All packages", href: "/packages" }, ...packageLinks],
  company: companyLinks,
};

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [mobile, setMobile] = useState(false);
  const [section, setSection] = useState<MenuKey | null>(null);
  const [path, setPath] = useState(pathname);
  const closeTimer = useRef<number | undefined>(undefined);
  const lenis = useLenis();
  const { scrollY } = useScroll();

  // Close menus whenever the route changes.
  if (path !== pathname) {
    setPath(pathname);
    setOpen(null);
    setMobile(false);
    setHidden(false);
  }

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 12);
    if (latest < 240 || latest < previous - 4) setHidden(false);
    else if (latest > previous + 4) setHidden(true);
  });

  useEffect(() => {
    if (!mobile) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [mobile, lenis]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enter = (menu?: MenuKey) => {
    window.clearTimeout(closeTimer.current);
    setOpen(menu ?? null);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  const solid = scrolled || open !== null || mobile;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${hidden && !open && !mobile ? "-translate-y-full" : "translate-y-0"}`}
      onMouseLeave={leave}
    >
      <div className={`border-b transition-colors duration-300 ${solid ? "border-line bg-paper/90 backdrop-blur-md" : "border-transparent"}`}>
        <div className="container-x flex h-[76px] items-center justify-between gap-5">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Sandesh Tech Soft, home">
            <LogoMark className="h-10 w-auto" />
            <span className="leading-none">
              <span className="display block text-[1.2rem] sm:text-[1.3rem]">Sandesh Tech Soft</span>
              <span className="mt-1.5 block text-[0.68rem] font-medium text-muted">ISO 9001:2015 certified</span>
            </span>
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {nav.map((item) => {
              const active =
                item.menu === "company"
                  ? companyLinks.some((link) => pathname === link.href)
                  : pathname.startsWith(item.href);
              return (
                <div key={item.label} onMouseEnter={() => enter(item.menu)}>
                  <Link
                    href={item.href}
                    onFocus={() => enter(item.menu)}
                    aria-expanded={item.menu ? open === item.menu : undefined}
                    className={`relative isolate flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors ${active ? "text-ink" : "text-ink-soft hover:text-ink"}`}
                  >
                    {item.menu && open === item.menu && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-sand" />
                    )}
                    {item.label}
                    {item.menu && <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open === item.menu ? "rotate-180" : ""}`} />}
                    {active && <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-orange" />}
                  </Link>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a href={site.phoneHref} className="hidden items-center gap-2 text-sm font-semibold 2xl:flex">
              <Phone /> {site.phone}
            </a>
            <Button href="/contact" className="hidden sm:inline-flex">
              Start a project
            </Button>
            <button
              type="button"
              className="round-btn relative lg:hidden"
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              onClick={() => setMobile((value) => !value)}
            >
              <span className={`absolute h-0.5 w-4 bg-current transition-transform duration-300 ${mobile ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-0.5 w-4 bg-current transition-transform duration-300 ${mobile ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease }}
            className="absolute inset-x-0 top-full hidden lg:block"
            onMouseEnter={() => enter(open)}
          >
            <div className="container-x pt-2">
              <div className="rounded-3xl border border-line bg-white p-8 shadow-[0_40px_80px_-40px_rgba(16,26,44,0.35)]">
                <Panel menu={open} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobile && (
          <motion.div
            key="mobile"
            data-lenis-prevent
            className="absolute inset-x-0 top-full h-[calc(100dvh-76px)] overflow-y-auto bg-paper lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease }}
          >
            <nav className="container-x pb-12 pt-4" aria-label="Mobile">
              {nav.map((item, i) => {
                const menu = item.menu;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, ease }}
                    className="border-b border-line"
                  >
                    {menu ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={section === menu}
                          onClick={() => setSection(section === menu ? null : menu)}
                          className="display flex w-full items-center justify-between py-4 text-3xl"
                        >
                          {item.label}
                          <ChevronDown className={`h-5 w-5 transition-transform ${section === menu ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {section === menu && (
                            <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                              {mobileLinks[menu].map((link) => (
                                <li key={link.href}>
                                  <Link href={link.href} onClick={() => setMobile(false)} className="block py-2 text-ink-soft">
                                    {link.title}
                                  </Link>
                                </li>
                              ))}
                              <li className="h-4" />
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link href={item.href} onClick={() => setMobile(false)} className="display block py-4 text-3xl">
                        {item.label}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
              <div className="mt-8 flex flex-col gap-4 font-medium">
                <a href={site.phoneHref} className="flex items-center gap-3">
                  <Phone /> {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3">
                  <Mail /> {site.email}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Panel({ menu }: { menu: MenuKey }) {
  if (menu === "services") {
    return (
      <div className="grid grid-cols-4 gap-8">
        {serviceGroups.map((group) => (
          <div key={group.title}>
            <p className="border-b border-line pb-2 text-sm font-semibold text-orange-deep">{group.title}</p>
            <ul className="mt-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="-mx-3 block rounded-lg px-3 py-1.5 text-[0.92rem] text-ink-soft transition-colors hover:bg-sand hover:text-ink">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  if (menu === "products") {
    return (
      <ul className="grid grid-cols-4 gap-4">
        {productLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="group block rounded-2xl p-2 transition-colors hover:bg-sand">
              {link.image && <Image src={link.image} alt="" width={1024} height={300} sizes="260px" className="h-auto w-full rounded-xl border border-line" />}
              <span className="mt-2.5 block text-sm font-semibold">{link.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  const links = menu === "packages" ? packageLinks : companyLinks;
  return (
    <div className="flex gap-4">
      <ul className={`grid flex-1 gap-3 ${menu === "packages" ? "grid-cols-4" : "grid-cols-3"}`}>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="block h-full rounded-2xl border border-line p-5 transition-colors hover:border-ink/30 hover:bg-sand">
              <span className="display block text-xl">{link.title}</span>
              <span className="mt-2 block text-sm text-muted">{link.note}</span>
            </Link>
          </li>
        ))}
      </ul>
      {menu === "company" && <Image src="/images/about/banyan.webp" alt="" width={596} height={402} sizes="200px" className="h-auto w-48 self-center" />}
    </div>
  );
}
