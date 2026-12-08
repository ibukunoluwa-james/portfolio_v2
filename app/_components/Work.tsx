import Image from "next/image";
import Reveal from "./Reveal";
import {
  ArrowUpRight,
  ButtonLink,
  Container,
  SectionHeading,
  StackList,
} from "./ui";
import { featuredProjects, moreProjects } from "./data";

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-12 pb-20 md:pt-16 md:pb-32">
      <Container>
        <SectionHeading
          id="work-title"
          title="Selected work"
          intro="Products I've designed, built and shipped, from payment infrastructure to the sites that explain it."
        />

        <div className="mt-14 flex flex-col gap-20 md:mt-20 md:gap-28">
          {featuredProjects.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <a
                href={p.demo ?? p.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title}, opens in a new tab`}
                tabIndex={-1}
                className={`group block lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
              >
                <Reveal
                  variant="media"
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-card group-hover:-translate-y-1"
                >
                  <div className="media-settle absolute inset-0">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1024px) 640px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </Reveal>
              </a>

              <Reveal className="lg:col-span-5">
                <p className="text-sm text-muted">
                  {p.context}, {p.year}
                </p>
                <h3 className="mt-2 font-display text-3xl tracking-[-0.02em] md:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-pretty text-muted md:text-lg">
                  {p.description}
                </p>
                <p className="mt-4 text-sm text-fg">
                  <span className="text-muted">Role: </span>
                  {p.role}
                </p>
                <StackList items={p.stack} className="mt-5" />
                <div className="mt-7 flex flex-wrap gap-3">
                  {p.demo ? (
                    <ButtonLink href={p.demo} external>
                      Visit live site
                    </ButtonLink>
                  ) : null}
                  {p.repo ? (
                    <ButtonLink href={p.repo} variant="secondary" external>
                      View code
                    </ButtonLink>
                  ) : null}
                </div>
              </Reveal>
            </article>
          ))}
        </div>

        <Reveal className="mt-24 md:mt-32">
          <h3 className="font-display text-2xl tracking-[-0.02em] md:text-3xl">More work</h3>
          <ul className="mt-6 border-t border-line">
            {moreProjects.map((m) => (
              <li key={m.title} className="border-b border-line">
                <a
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)_auto] md:items-baseline"
                >
                  <span className="font-display text-xl tracking-[-0.01em] transition-colors duration-200 group-hover:text-muted md:text-2xl">
                    {m.title}
                  </span>
                  <span className="text-sm text-muted md:text-base">{m.summary}</span>
                  <span className="text-sm text-muted">{m.stack}</span>
                  <ArrowUpRight className="hidden size-4 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent md:block" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
