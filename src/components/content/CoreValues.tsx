import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";

const values = [
  "We shall uphold the dignity of the individual.",
  "We shall honor all commitments.",
  "We shall be committed to quality, innovation and growth in every endeavor.",
  "We shall be responsible corporate citizens.",
];

export function CoreValues() {
  return (
    <section className="container-x grid items-center gap-12 py-24 lg:grid-cols-2">
      <Reveal>
        <Image src="/images/about/banyan.webp" alt="Banyan tree, the symbol of our core values" width={596} height={402} sizes="(max-width: 1024px) 100vw, 560px" className="mx-auto h-auto w-full max-w-xl" />
      </Reveal>
      <div>
        <p className="eyebrow">Core values</p>
        <h2 className="display mt-5 text-[clamp(2.2rem,4.2vw,3.7rem)]">Rooted like a banyan.</h2>
        <ol className="mt-8">
          {values.map((value, i) => (
            <Reveal as="li" key={value} delay={i * 0.1} className="flex gap-6 border-t border-line py-5">
              <span className="display text-xl text-orange-deep">{`0${i + 1}`}</span>
              <p className="text-lg">{value}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
