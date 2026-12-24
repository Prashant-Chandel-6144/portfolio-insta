import Image from "next/image";

import { DotField } from "@/components/backgrounds/dot-field";
import { FlowBackground } from "@/components/backgrounds/flow-background";
import { MathSprintFeatures } from "@/components/mathsprint-features";
import { SprintPhone } from "@/components/sprint-phone";
import { site } from "@/lib/site";

const shell = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const button =
  "pressable inline-flex h-13 items-center rounded-full px-7 text-lg font-semibold";

export default function Home() {
  const hasContact = Boolean(site.email || site.github);

  return (
    <>
        <header className={`${shell} absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 py-5`}>
          <p className="text-lg font-semibold">{site.name}</p>
          <nav aria-label="Main" className="flex gap-6 font-medium">
            <a href="#mathsprint" className="py-2 underline-offset-4 hover:underline">
              MathSprint
            </a>
            {hasContact && (
              <a href="#contact" className="py-2 underline-offset-4 hover:underline">
                Contact
              </a>
            )}
          </nav>
        </header>
      <main>
      <div className="relative isolate overflow-hidden">
        <FlowBackground />

        <div
          className={`${shell} grid items-center gap-14 pt-28 pb-24 lg:min-h-svh lg:grid-cols-[1.25fr_1fr] lg:pt-20 lg:pb-16`}
        >
          <div>
            <h1 className="enter text-5xl leading-[1.03] font-semibold tracking-[-0.04em] sm:text-7xl">
              I build apps for phones and the web.
            </h1>
            <p
              className="enter mt-7 max-w-[32rem] text-xl leading-relaxed text-[#cfd9ef]"
              style={{ "--i": 1 }}
            >
              {site.intro}
            </p>
            <div className="enter mt-9" style={{ "--i": 2 }}>
              <a href="#mathsprint" className={`${button} bg-primary text-primary-foreground hover:bg-[#7bf0e1]`}>
                See MathSprint
              </a>
            </div>
          </div>
          <div className="enter flex justify-center lg:justify-end" style={{ "--i": 3 }}>
            <SprintPhone />
          </div>
        </div>
      </div>

      <section id="mathsprint" className="relative isolate py-20 lg:py-28">
        <DotField />
        <div className={shell}>
          <div className="mb-12 flex flex-col gap-7 sm:flex-row sm:items-center lg:mb-16">
            <Image
              src="/mathsprint-icon.webp"
              alt="MathSprint app icon: a sprinter trailed by maths symbols"
              width={144}
              height={144}
              className="size-28 rounded-[1.75rem] ring-1 ring-[#3b518c] sm:size-36"
            />
            <div>
              <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">MathSprint</h2>
              <p className="mt-3 max-w-[38rem] text-xl leading-relaxed text-muted-foreground">
                Timed maths tests on Android, iOS and the web, with one side for
                students and another for their teachers.
              </p>
            </div>
          </div>
          <MathSprintFeatures />
          <p className="mt-10 text-lg text-muted-foreground">
            Built with Expo, React Native, TypeScript and Supabase.
          </p>
        </div>
      </section>

      {hasContact && (
        <section id="contact" className="relative isolate overflow-hidden py-24 lg:py-32">
          <div aria-hidden="true" className="flow-fallback absolute inset-0 -z-10" />
          <div className={shell}>
            <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
              Have an app in mind?
            </h2>
            <div className="mt-9 flex flex-wrap gap-3">
              {site.email && (
                <a
                  href={`mailto:${site.email}`}
                  className={`${button} bg-primary text-primary-foreground hover:bg-[#7bf0e1]`}
                >
                  Email me
                </a>
              )}
              {site.github && (
                <a href={site.github} className={`${button} bg-secondary hover:bg-[#22366c]`}>
                  View GitHub
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      </main>

      <footer className="border-t">
        <p className={`${shell} py-8 text-muted-foreground`}>{site.name}</p>
      </footer>
    </>
  );
}
