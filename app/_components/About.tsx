import Reveal from "./Reveal";
import { Container } from "./ui";
import { aboutParagraphs, principles, skillGroups } from "./data";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              id="about-title"
              className="font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.02] tracking-[-0.03em] text-balance"
            >
              An engineer who treats money paths with care.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <Reveal className="flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-pretty text-muted">
              {aboutParagraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
            </Reveal>
            <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              {principles.map((item, i) => (
                <Reveal as="li" key={item.title} delay={i * 0.08} className="bg-bg p-6">
                  <h3 className="font-display text-xl tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        <Reveal className="mt-20 border-t border-line pt-10 md:mt-28">
          <h3 className="font-display text-2xl tracking-[-0.02em] md:text-3xl">What I work with</h3>
          <dl className="mt-8">
            {skillGroups.map((g) => (
              <div
                key={g.label}
                className="grid gap-1 border-b border-line py-4 first:border-t md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8"
              >
                <dt className="text-sm text-muted">{g.label}</dt>
                <dd className="text-base text-fg">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
