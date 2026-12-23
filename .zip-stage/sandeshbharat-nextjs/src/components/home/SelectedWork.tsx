import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/icons";
import { categoryLabel } from "@/lib/categories";
import type { Project } from "@/lib/types";

export function SelectedWork({ projects, total }: { projects: Project[]; total: number }) {
  const columns = [projects.filter((_, i) => i % 2 === 0), projects.filter((_, i) => i % 2 === 1)];

  return (
    <section className="container-x py-24 md:py-32">
      <Reveal className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="display mt-5 max-w-2xl text-[clamp(2.3rem,5vw,4.4rem)]">Websites people rely on every day.</h2>
        </div>
        <Button href="/portfolio" variant="outline">
          View all {total} projects
        </Button>
      </Reveal>

      <div className="grid gap-10 md:grid-cols-2">
        {columns.map((column, c) => (
          <Parallax key={c} amount={c === 0 ? 14 : 56} className={c === 1 ? "md:pt-28" : ""}>
            <div className="space-y-10">
              {column.map((project) => (
                <WorkCard key={project.id} project={project} />
              ))}
            </div>
          </Parallax>
        ))}
      </div>
    </section>
  );
}

function WorkCard({ project }: { project: Project }) {
  const body = (
    <>
      <BrowserFrame url={project.url}>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.image}
            alt={`Website of ${project.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover object-top transition-transform duration-1000 group-hover:scale-[1.05]"
          />
        </div>
      </BrowserFrame>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="display text-2xl leading-tight">{project.name}</h3>
          <p className="mt-1.5 text-sm text-muted">{categoryLabel(project.category)}</p>
        </div>
        <span className="round-btn shrink-0 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
          <ArrowUpRight />
        </span>
      </div>
    </>
  );

  return project.url ? (
    <a href={project.url} target="_blank" rel="noreferrer" className="group block">
      {body}
    </a>
  ) : (
    <Link href="/portfolio" className="group block">
      {body}
    </Link>
  );
}
