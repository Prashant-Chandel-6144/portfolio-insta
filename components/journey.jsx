import {
  AtomIcon,
  CodeIcon,
  DeviceMobileIcon,
  HardDrivesIcon,
  RocketLaunchIcon,
} from "@phosphor-icons/react/ssr";

import { SectionHeading } from "@/components/section-heading";
import { journey } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons = {
  "Web basics": CodeIcon,
  "React and Next.js": AtomIcon,
  "React Native": DeviceMobileIcon,
  Backend: HardDrivesIcon,
};

export function Journey() {
  return (
    <>
      <SectionHeading label="Journey" title="How I got here">
        <p>From a first HTML page to apps that run on phones and the web.</p>
      </SectionHeading>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {journey.map((step, i) => {
          const latest = i === journey.length - 1;
          const Icon = icons[step.title] ?? RocketLaunchIcon;
          return (
            <li
              key={step.title}
              className={cn(
                "rounded-2xl border bg-card p-6 lg:col-span-2",
                i > 2 && "lg:col-span-3",
                latest &&
                  "border-[#8a4117] bg-linear-to-b from-[#2b1408] to-[#0d0603] shadow-[0_0_60px_-15px_rgb(255_100_20/0.5)] sm:max-lg:col-span-2",
              )}
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-muted-foreground">{step.year ?? `Step ${i + 1}`}</p>
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-lg bg-secondary text-muted-foreground",
                    latest && "bg-ember text-black",
                  )}
                >
                  <Icon size={24} aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          );
        })}
      </ol>
    </>
  );
}
