import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import type { Offering } from "@/lib/types";
import { ServicesList } from "./ServicesList";

export function ServicesSection({ items }: { items: Offering[] }) {
  return (
    <section className="container-x py-24">
      <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Services</p>
          <h2 className="display mt-5 max-w-2xl text-[clamp(2.3rem,5vw,4.4rem)]">We have a transparent &amp; open culture.</h2>
        </div>
        <Button href="/services" variant="outline">
          All services
        </Button>
      </Reveal>
      <ServicesList items={items} />
    </section>
  );
}
