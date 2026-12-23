import { Reveal } from "@/components/motion/Reveal";
import { Check } from "@/components/ui/icons";
import type { Block } from "@/lib/types";

const two = (n: number) => String(n).padStart(2, "0");

/** Renders structured page content stored in the database. */
export function Blocks({ blocks }: { blocks: Block[] }) {
  const lead = blocks.findIndex((block) => block.type === "p");

  return (
    <div className="space-y-8">
      {blocks.map((block, i) => {
        if (block.type === "p") {
          return (
            <Reveal key={i}>
              <p className={i === lead ? "text-xl leading-relaxed text-ink md:text-[1.4rem] md:leading-[1.65]" : "leading-[1.85] text-ink-soft"}>
                {block.text}
              </p>
            </Reveal>
          );
        }
        if (block.type === "h") {
          return (
            <Reveal key={i}>
              <h2 className="display pt-5 text-[clamp(1.65rem,2.7vw,2.25rem)] leading-[1.1]">{block.text}</h2>
            </Reveal>
          );
        }
        if (block.type === "modules") {
          return (
            <div key={i} className="grid gap-4 md:grid-cols-2">
              {block.items.map((module, j) => (
                <Reveal key={module.title} delay={(j % 2) * 0.08} className="rounded-3xl border border-line bg-white p-6">
                  <p className="display text-xl text-orange-deep">{two(j + 1)}</p>
                  <h3 className="display mt-2 text-xl">{module.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-ink-soft">
                    {module.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-blue" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          );
        }
        if (block.items.some((item) => item.label)) {
          return (
            <ul key={i} className="grid gap-4 sm:grid-cols-2">
              {block.items.map((item, j) => (
                <Reveal as="li" key={j} delay={(j % 2) * 0.08} className="rounded-3xl border border-line bg-white p-6">
                  <span className="display text-xl text-orange-deep">{two(j + 1)}</span>
                  {item.label && <h3 className="display mt-3 text-[1.3rem] leading-tight">{item.label}</h3>}
                  <p className="mt-2 text-ink-soft">{item.text}</p>
                </Reveal>
              ))}
            </ul>
          );
        }
        return (
          <ul key={i} className="grid gap-x-10 sm:grid-cols-2">
            {block.items.map((item, j) => (
              <Reveal as="li" key={j} delay={(j % 2) * 0.06} y={16} className="flex gap-3 border-b border-line py-3.5">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue-soft text-blue">
                  <Check className="h-3 w-3" />
                </span>
                <span>{item.text}</span>
              </Reveal>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
