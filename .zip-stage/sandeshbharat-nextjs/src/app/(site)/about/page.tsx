import type { Metadata } from "next";
import Image from "next/image";
import { CoreValues } from "@/components/content/CoreValues";
import { PageHero } from "@/components/content/PageHero";
import { Stats } from "@/components/home/Stats";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Check } from "@/components/ui/icons";
import { getStats } from "@/lib/queries";


export const metadata: Metadata = {
  title: "About us",
  description: "Sandesh Tech Soft (P) Ltd. is a leading website development company in Gorakhpur with 18+ years of experience.",
};

const groups = [
  {
    title: "Our website development services",
    items: ["Custom website design", "Responsive web development", "E-commerce website development", "Website maintenance and support"],
  },
  {
    title: "Why choose Sandesh Tech Soft?",
    items: ["Expert team of web developers", "Affordable website development solutions", "Quick turnaround time", "100% client satisfaction guarantee"],
  },
];

export default async function AboutPage() {
  const stats = await getStats();

  return (
    <>
      <PageHero
        crumbs={[{ label: "About us" }]}
        title="About us"
        lead="Sandesh Tech Soft (P) Ltd. is a leading website development company in Gorakhpur, Uttar Pradesh. With 18+ years of experience, we offer web development services to businesses of all sizes."
      >
        <Reveal delay={0.2}>
          <BrowserFrame url="https://mgug.ac.in/">
            <div className="relative aspect-[16/9]">
              <Image src="/images/showcase/03.webp" alt="Mahayogi Gorakhnath University website, built by our team" fill sizes="(max-width: 1024px) 100vw, 500px" className="object-cover object-top" loading="eager" />
            </div>
          </BrowserFrame>
        </Reveal>
      </PageHero>

      <section className="container-x grid gap-10 border-t border-line py-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="display text-[clamp(2rem,3.8vw,3.3rem)]">Best website development company in Gorakhpur.</h2>
        </Reveal>
        <Reveal className="space-y-6 text-lg leading-[1.8] text-ink-soft lg:col-span-7">
          <p>
            Our team is made up of well trained, experienced technical and support individuals with a wide range of project
            experience and expertise. We are very customer focused, and feel that good communication skills are vital to the
            success of any project. Our team have a highly flexible attitude and a hunger towards new technology and techniques.
          </p>
          <p>
            With over 18 years of experience in website development, Sandesh Tech Soft (P) Ltd. is the oldest and most popular
            internet website developers in Gorakhpur. Our team of experts has been helping businesses, organisations and
            individuals create a strong online presence and achieve their digital goals.
          </p>
          <p>
            We understand the importance of having a professional website for your business. Our developers work closely with
            clients to understand their requirements, and use the latest technologies to build responsive, user-friendly and
            search engine optimised websites that help businesses grow online.
          </p>
        </Reveal>
      </section>

      <section className="container-x grid gap-5 md:grid-cols-2">
        {groups.map((group, g) => (
          <Reveal key={group.title} delay={g * 0.1} className={`rounded-[2rem] p-8 md:p-10 ${g ? "bg-blue-deep text-white" : "border border-line bg-white"}`}>
            <h2 className="display text-3xl leading-tight">{group.title}</h2>
            <ul className="mt-6">
              {group.items.map((item) => (
                <li key={item} className={`flex items-center gap-3 border-t py-4 ${g ? "border-white/15" : "border-line"}`}>
                  <Check className="h-5 w-5 shrink-0 text-orange" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </section>

      <section className="container-x py-24 md:py-32">
        <p className="eyebrow">Our people</p>
        <ScrollWords
          className="display mt-7 max-w-5xl text-[clamp(2rem,4.2vw,3.7rem)] font-semibold leading-[1.08]"
          text="Having the best people on our team has been the key to our success for over 18 years. In order to deliver the best business solutions we invest in the best people."
        />
      </section>

      <div className="border-y border-line bg-white">
        <CoreValues />
      </div>
      <Stats stats={stats} />
    </>
  );
}
