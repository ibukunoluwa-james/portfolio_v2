import Reveal from "./Reveal";
import TimelineLine from "./TimelineLine";
import { ButtonLink, Container, SectionHeading, StackList } from "./ui";
import { experience, profile } from "./data";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-line bg-surface/40 py-20 md:py-28"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="experience-title"
              title="Experience"
              intro="Where I've worked and studied, and what I owned there."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={profile.resumeUrl} variant="secondary" external>
                Full résumé
              </ButtonLink>
            </div>
          </div>
        </div>

        <TimelineLine>
          <ol>
            {experience.map((role) => (
              <Reveal as="li" key={`${role.org}-${role.title}`} className="relative pb-14 pl-8 last:pb-0 md:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute top-[0.45rem] left-0 size-[15px] rounded-full border border-line bg-bg"
                >
                  <span className="absolute inset-[3px] rounded-full bg-accent" />
                </span>
                <p className="flex items-center gap-2 text-sm text-muted">
                  {role.period}
                  <span aria-hidden="true">/</span>
                  {role.place}
                </p>
                <h3 className="mt-2 font-display text-2xl tracking-[-0.02em] md:text-3xl">
                  {role.title}, <span className="text-muted">{role.org}</span>
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-pretty text-muted">
                  {role.summary}
                </p>
                <ul className="mt-5 flex max-w-2xl flex-col gap-3">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3 text-base leading-relaxed text-pretty text-fg/90">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-muted" />
                      {point}
                    </li>
                  ))}
                </ul>
                {role.stack.length ? <StackList items={role.stack} className="mt-5" /> : null}
              </Reveal>
            ))}
          </ol>
        </TimelineLine>
      </Container>
    </section>
  );
}
