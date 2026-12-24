import Image from "next/image";

import { About } from "@/components/about";
import { EmberGrid } from "@/components/backgrounds/ember-grid";
import { Journey } from "@/components/journey";
import { MathSprintFeatures } from "@/components/mathsprint-features";
import { SprintWindow } from "@/components/sprint-window";
import { site } from "@/lib/site";

const shell = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const button =
  "pressable inline-flex h-12 items-center justify-center rounded-[10px] px-6 font-semibold";
const primary = `${button} bg-primary text-primary-foreground hover:bg-white`;
const secondary = `${button} border bg-black/60 hover:border-ember`;

export default function Home() {
  const hasContact = Boolean(site.email || site.github);
  const nav = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Journey", "#journey"],
    ["Work", "#work"],
    ...(hasContact ? [["Contact", "#contact"]] : []),
  ];

  return (
    <>
      <EmberGrid />
      <header
        className={`${shell} absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5`}
      >
        <p className="flex items-center gap-3 font-heading text-lg font-bold">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-lg bg-ember text-sm text-black"
          >
            PC
          </span>
          {site.name}
        </p>
        <nav
          aria-label="Main"
          className="flex justify-between gap-x-3 text-[#c9c4bb] max-sm:w-full sm:gap-x-7"
        >
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="py-2 transition-colors hover:text-ember">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="relative isolate pt-40 pb-20 sm:pt-36 lg:pb-28">
          <div aria-hidden="true" className="ember-glow absolute inset-x-0 top-0 -z-10 h-[44rem]" />
          <div className={`${shell} text-center`}>
            <h1 className="enter mx-auto max-w-4xl text-[2.7rem] leading-[1.05] font-bold tracking-[-0.035em] sm:text-7xl">
              Full Stack <span className="ember-text">Web & Mobile</span> Developer
            </h1>
            <p
              className="enter mx-auto mt-6 max-w-[36rem] text-lg leading-relaxed text-[#c9c4bb] sm:text-xl"
              style={{ "--i": 1 }}
            >
              {site.intro}
            </p>
            <div className="enter mt-8 flex flex-wrap justify-center gap-3" style={{ "--i": 2 }}>
              <a href="#work" className={primary}>
                See my work
              </a>
              {hasContact && (
                <a href="#contact" className={secondary}>
                  Contact me
                </a>
              )}
            </div>
            <div className="enter mx-auto mt-14 max-w-4xl" style={{ "--i": 3 }}>
              <SprintWindow />
            </div>
          </div>
        </section>

        <section id="about" className="py-20 lg:py-28">
          <div className={shell}>
            <About />
          </div>
        </section>

        <section id="journey" className="py-20 lg:py-28">
          <div className={shell}>
            <Journey />
          </div>
        </section>

        <section id="work" className="py-20 lg:py-28">
          <div className={shell}>
            <p className="mb-6 font-mono text-ember">[ Work ]</p>
            <div className="mb-12 flex flex-col gap-7 sm:flex-row sm:items-center lg:mb-16">
              <Image
                src="/mathsprint-icon.webp"
                alt="MathSprint app icon: a sprinter trailed by maths symbols"
                width={144}
                height={144}
                className="size-28 rounded-[1.75rem] ring-1 ring-[#3a3f66] sm:size-36"
              />
              <div>
                <h2 className="text-5xl font-bold tracking-[-0.04em] sm:text-7xl">MathSprint</h2>
                <p className="mt-3 max-w-[38rem] text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  My main project: timed maths tests on Android, iOS and the web, with one side for
                  students and another for their teachers.
                </p>
              </div>
            </div>
            <MathSprintFeatures />
            <p className="mt-8 text-lg text-muted-foreground">
              Built with Expo, React Native, TypeScript and Supabase.
            </p>
          </div>
        </section>
      </main>

      <footer id="contact" className="relative isolate overflow-hidden border-t bg-black">
        <div aria-hidden="true" className="ember-glow absolute inset-0 -z-10 rotate-180" />
        <div className={`${shell} grid gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28`}>
          <p className="font-heading text-5xl leading-none font-bold tracking-[-0.045em] sm:text-7xl">
            {site.name}
          </p>
          {hasContact && (
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.02em]">
                Have an app or website in mind?
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-[#c9c4bb]">
                Tell me what you want to build and who it’s for.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {site.email && (
                  <a href={`mailto:${site.email}`} className={primary}>
                    {site.email}
                  </a>
                )}
                {site.github && (
                  <a href={site.github} className={secondary}>
                    View GitHub
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </footer>
    </>
  );
}
