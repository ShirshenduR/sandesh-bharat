import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Button } from "@/components/ui/Button";

const shots = [
  { src: "/images/work/006.webp", url: "http://brdmc.ac.in/", alt: "Baba Raghav Das Medical College website", box: "w-[80%]", amount: 30 },
  { src: "/images/work/009.webp", url: "http://www.vidyamandir.edu.in/", alt: "Saraswati Vidya Mandir website", box: "relative z-10 ml-auto -mt-10 w-[68%]", amount: 70 },
  { src: "/images/work/012.webp", url: "https://dnpgcollege.edu.in/", alt: "Digvijai Nath PG College website", box: "relative z-20 -mt-8 ml-[6%] w-[62%]", amount: 110 },
];

export function Welcome() {
  return (
    <section className="container-x grid gap-16 py-12 lg:grid-cols-12 lg:py-24">
      <div className="order-2 self-center lg:order-1 lg:col-span-5">
        {shots.map((shot) => (
          <Parallax key={shot.src} amount={shot.amount} className={shot.box}>
            <BrowserFrame url={shot.url}>
              <div className="relative aspect-[16/9]">
                <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 1024px) 70vw, 380px" className="object-cover object-top" />
              </div>
            </BrowserFrame>
          </Parallax>
        ))}
      </div>

      <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-8">
        <p className="eyebrow">Welcome to Sandesh Tech Soft (P) Ltd.</p>
        <ScrollWords
          className="display mt-7 text-[clamp(2rem,3.9vw,3.5rem)] font-semibold leading-[1.07]"
          text="Having the best people on our team has been the key to our success for over 18 years. To deliver the best business solutions, we invest in the best people."
        />
        <Reveal>
          <p className="mt-8 max-w-2xl leading-[1.8] text-ink-soft">
            Our team is made up of well trained, experienced technical and support individuals with a wide range of project
            experience and expertise. We are very customer focused, and feel that good communication skills are vital to the
            success of any project. Our team have a highly flexible attitude and a hunger towards new technology and
            techniques.
          </p>
          <p className="mt-5 max-w-2xl border-l-2 border-orange pl-5 font-medium leading-relaxed">
            The oldest and most popular website developers in Gorakhpur, helping businesses, organisations and individuals
            create a strong online presence and achieve their digital goals.
          </p>
          <Button href="/about" variant="outline" className="mt-9">
            More about us
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
