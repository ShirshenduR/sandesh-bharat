export function ClientMarquee({ names }: { names: string[] }) {
  const half = Math.ceil(names.length / 2);
  return (
    <section className="border-y border-line bg-white py-10" aria-label="Institutions we have worked with">
      <p className="container-x mb-6 text-sm font-medium text-muted">Trusted by institutions across Uttar Pradesh and beyond</p>
      <Row names={names.slice(0, half)} />
      <Row names={names.slice(half)} reverse />
    </section>
  );
}

function Row({ names, reverse = false }: { names: string[]; reverse?: boolean }) {
  return (
    <div className="marquee">
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex" aria-hidden={copy === 1}>
            {names.map((name, i) => (
              <li key={`${name}-${i}`} className="marquee-item display">
                <span>{name}</span>
                <span className="h-2 w-2 rounded-full bg-orange" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
