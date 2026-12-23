import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/content/PageHero";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { BrowserFrame } from "@/components/ui/BrowserFrame";

export const metadata: Metadata = {
  title: "Mission",
  description: "To build and maintain healthy IT platforms that exceed our partners' expectations.",
};

const pillars = ["Creative designs", "Highly skilled consultants", "Best-of-breed partnerships", "Proven approaches"];

const shots = [
  { src: "/images/showcase/10.webp", url: "https://www.gorakhnathmandir.in/", alt: "Sri Gorakhnath Mandir website", amount: 20 },
  { src: "/images/showcase/02.webp", url: "http://mmmut.ac.in/", alt: "MMMUT website", amount: 60 },
  { src: "/images/showcase/12.webp", url: "http://www.fatimahospitalgkp.com/", alt: "Fatima Hospital website", amount: 35 },
];

export default function MissionPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Mission" }]} title="Our mission" />

      <section className="container-x border-t border-line py-20">
        <ScrollWords
          className="display max-w-6xl text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[1.07]"
          text="To build and maintain healthy IT platforms that exceed our partners’ expectations."
        />
      </section>

      <section className="container-x grid gap-12 pb-24 lg:grid-cols-12">
        <Reveal className="space-y-6 text-lg leading-[1.8] text-ink-soft lg:col-span-6">
          <p>
            Sandesh Tech Soft is a technology architecture implementation and management company that understands the
            importance of business dealings driven by integrity and respect. We partner with clients who recognise the
            significance of technology in achieving their business objectives.
          </p>
          <p>
            We bring to the partnership a portfolio of creative designs, highly skilled consultants, best-of-breed
            partnerships and proven approaches to build business-critical infrastructures that meet or exceed our
            client&rsquo;s expectations.
          </p>
        </Reveal>
        <ol className="lg:col-span-5 lg:col-start-8">
          {pillars.map((pillar, i) => (
            <Reveal as="li" key={pillar} delay={i * 0.1} className="flex items-baseline gap-6 border-t border-line py-6 last:border-b">
              <span className="display text-xl text-orange-deep">{`0${i + 1}`}</span>
              <span className="display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">{pillar}</span>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="container-x grid gap-5 pb-12 md:grid-cols-3">
        {shots.map((shot) => (
          <Parallax key={shot.src} amount={shot.amount}>
            <BrowserFrame url={shot.url}>
              <div className="relative aspect-[16/11]">
                <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover object-top" />
              </div>
            </BrowserFrame>
          </Parallax>
        ))}
      </section>
    </>
  );
}
