import Link from "next/link";
import { LogoMark } from "@/components/brand/LogoMark";
import { Odometer } from "@/components/motion/Odometer";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { ArrowRight } from "@/components/ui/icons";

const facts = [
  { value: 95, text: "of our customers have come back with new projects." },
  { value: 96, text: "of our business comes through word of mouth." },
];

export function Pledge() {
  return (
    <section className="container-x py-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-blue-deep px-6 py-16 text-white md:px-16 md:py-24">
        <LogoMark className="pointer-events-none absolute -right-28 -top-10 w-[460px] opacity-[0.14]" />
        <p className="relative text-sm font-semibold text-white/70">Our quality pledge</p>
        <ScrollWords
          className="display relative mt-7 max-w-5xl text-[clamp(2.1rem,4.8vw,4.4rem)] font-semibold leading-[1.05]"
          text="We shall deliver defect-free products, services and solutions to meet the requirements of our customers, the first time, every time."
        />
        <div className="relative mt-16 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.value}>
              <p className="display flex text-6xl text-orange">
                <Odometer value={fact.value} />%
              </p>
              <p className="mt-3 max-w-[17rem] text-white/75">{fact.text}</p>
            </div>
          ))}
          <div className="self-end md:justify-self-end">
            <Link href="/quality-policy" className="link-line inline-flex items-center gap-2 font-semibold">
              Read our quality policy <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
