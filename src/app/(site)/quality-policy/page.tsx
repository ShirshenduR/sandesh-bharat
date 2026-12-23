import type { Metadata } from "next";
import { CoreValues } from "@/components/content/CoreValues";
import { PageHero } from "@/components/content/PageHero";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Quality policy",
  description: "Defect-free products, services and solutions, the first time, every time.",
};

const pillars = [
  { title: "People", text: "Total employee participation in quality improvement." },
  { title: "Processes", text: "Continuous improvement, tied directly to business goals." },
  { title: "Products", text: "Defect-free delivery that leads to customer satisfaction." },
];

export default function QualityPolicyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Quality policy" }]}
        title="The first time, every time."
        lead="We shall deliver defect free products, services and solutions to meet the requirements of our external and internal customers the first time, every time."
      />

      <section className="container-x grid gap-10 border-t border-line py-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="display text-[clamp(2rem,3.8vw,3.3rem)]">A never-ending pursuit of superior quality.</h2>
        </Reveal>
        <Reveal className="space-y-6 text-lg leading-[1.8] text-ink-soft lg:col-span-7">
          <p>
            To exist as a market leader in a globally competitive marketplace, organisations need to adopt and implement a
            continuous improvement-based quality policy. One of the key elements to STS&rsquo;s success is its never-ending
            pursuit of superior quality in all its endeavors.
          </p>
          <p>
            STS believes in the Total Quality Management philosophy as a means for continuous improvement, total employee
            participation in quality improvement and customer satisfaction. Its concept of quality addresses people, processes
            and products.
          </p>
          <p>
            We have adapted to newer and better quality standards that helped us effectively tie quality with business goals,
            leading to customer and employee satisfaction.
          </p>
        </Reveal>
      </section>

      <section className="container-x grid gap-4 md:grid-cols-3">
        {pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.1} className={`flex min-h-[16rem] flex-col justify-between rounded-[2rem] p-8 ${i === 1 ? "bg-blue-deep text-white" : "border border-line bg-white"}`}>
            <span className="display text-xl text-orange">{`0${i + 1}`}</span>
            <div>
              <h3 className="display text-4xl">{pillar.title}</h3>
              <p className={`mt-3 ${i === 1 ? "text-white/75" : "text-muted"}`}>{pillar.text}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <CoreValues />
    </>
  );
}
