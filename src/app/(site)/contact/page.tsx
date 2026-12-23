import type { Metadata } from "next";
import { PageHero } from "@/components/content/PageHero";
import { ContactSection } from "@/components/home/ContactSection";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Sandesh Tech Soft (P) Ltd. in Shahpur, Gorakhpur. Call +91 99198 19824 or email support@sandeshbharat.com.",
};

export default function ContactPage() {
  const map = encodeURIComponent(site.mapQuery);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        title="Let us talk."
        lead="Questions about a package, a product or a new website? Call, email or send us a message."
      />
      <ContactSection />
      <Reveal className="container-x">
        <div className="overflow-hidden rounded-[2rem] border border-line bg-sand">
          <iframe
            title="Map showing Shahpur, Gorakhpur"
            src={`https://www.google.com/maps?q=${map}&output=embed`}
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <a href={`https://www.google.com/maps/search/?api=1&query=${map}`} target="_blank" rel="noreferrer" className="link-line mt-4 inline-flex items-center gap-1.5 font-semibold">
          Open in Google Maps <ArrowUpRight />
        </a>
      </Reveal>
    </>
  );
}
