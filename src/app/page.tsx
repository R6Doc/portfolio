import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { chapters } from "./chapters";
import { caseStudies, experience, moreWork, profile, skills } from "./data";
import { KineticName, WordInput } from "./interactive";
import Stage from "./stage";

function Section({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  const c = chapters.find((x) => x.id === id)!;
  return (
    <section id={id} className={`chapter ${className}`} style={{ "--accent": c.accent } as CSSProperties}>
      {children}
    </section>
  );
}

const external = { target: "_blank", rel: "noreferrer" };

export default function Home() {
  return (
    <>
      <Stage />
      <header className="site-header">
        <a href="#top">Michael Galindez</a>
        <nav aria-label="Main">
          <a href="#art-studio">Work</a>
          <a href="#more" className="wide-only">Experience</a>
          <a href="#contact">Contact</a>
          <a href={profile.cv} download>CV</a>
        </nav>
      </header>

      <main>
        <Section id="top" className="flex min-h-svh flex-col justify-between pb-10 pt-28">
          <KineticName lines={["Michael", "Galindez"]} />
          <div className="hero-foot">
            <p className="max-w-xl text-xl leading-snug sm:text-2xl">
              Senior software engineer in Medellín. I build AI agents, cloud systems and the integrations between them.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#art-studio" className="button solid">See the work</a>
              <a href={profile.github} className="button" {...external}>GitHub</a>
              <a href={profile.linkedin} className="button" {...external}>LinkedIn</a>
            </div>
          </div>
        </Section>

        {caseStudies.map((c) => {
          const side = chapters.find((x) => x.id === c.slug)!.side;
          return (
            <Section key={c.slug} id={c.slug} className="project">
              <article className={side === -1 ? "project-copy ml-auto" : "project-copy"}>
                <p className="text-base text-[var(--accent)]">{c.client}</p>
                <h2 className="title">{c.title}</h2>
                <p className="mt-6 text-xl leading-snug">{c.summary}</p>
                <ul className="mt-8 space-y-2 text-lg font-semibold leading-snug">
                  {c.impact.map((m) => <li key={m}>{m}</li>)}
                </ul>
                <details className="mt-8">
                  <summary>How I built it</summary>
                  <p className="mt-4">{c.problem}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5">
                    {c.built.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </details>
                <p className="stack">{c.stack.join(", ")}</p>
                {c.link && <a href={c.link.href} className="button mt-6" {...external}>Visit {c.link.label}</a>}
              </article>
              {c.samples && (
                <figure className="samples">
                  <figcaption>Made with {c.title}. Client branding removed.</figcaption>
                  <div>
                    {c.samples.map((s) => (
                      <Image key={s.src} {...s} alt={s.alt} unoptimized style={{ flexGrow: s.width / s.height }} />
                    ))}
                  </div>
                </figure>
              )}
            </Section>
          );
        })}

        <Section id="more" className="py-[40vh]">
          <div className="mx-auto max-w-5xl">
            <h2 className="title">More things I shipped</h2>
            {moreWork.map((g) => (
              <section key={g.group} className="mt-16" style={{ "--accent": g.accent } as CSSProperties}>
                <h3 className="group-title">{g.group}</h3>
                <ul className="rows mt-5">
                  {g.items.map((w) => (
                    <li key={w.title}>
                      <h4>{w.title}</h4>
                      <p>{w.text}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <h2 className="title mt-32">Experience</h2>
            <ol className="rows mt-12">
              {experience.map((e) => (
                <li key={e.company + e.role}>
                  <div>
                    <h3>{e.company}</h3>
                    <p>{e.period}</p>
                  </div>
                  <div>
                    <p className="font-semibold">{e.role}</p>
                    <p className="mt-1">{e.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h2 className="title mt-32">Tools</h2>
            <ul className="rows mt-12">
              {skills.map((g) => (
                <li key={g.group}>
                  <h3>{g.group}</h3>
                  <p>{g.items.join(", ")}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="play" className="flex min-h-[150svh] flex-col items-center justify-center text-center">
          <h2 className="title">Your turn</h2>
          <div className="h-[46svh]" aria-hidden="true" />
          <WordInput />
        </Section>

        <Section id="contact" className="flex min-h-[130svh] flex-col justify-end pb-10">
          <div className="flex min-h-svh flex-col justify-between pt-28">
            <div>
              <h2 className="title max-w-4xl">Have a workflow that should run itself?</h2>
              <a href={`mailto:${profile.email}`} className="mail">{profile.email}</a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={profile.linkedin} className="button solid" {...external}>LinkedIn</a>
              <a href={profile.github} className="button" {...external}>GitHub</a>
              <a href={profile.cv} className="button" download>Download CV</a>
            </div>
          </div>
        </Section>
      </main>
    </>
  );
}
