import {
  BrowserIcon,
  DatabaseIcon,
  DeviceMobileIcon,
  HardDrivesIcon,
} from "@phosphor-icons/react/ssr";

import { SectionHeading } from "@/components/section-heading";
import { about } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons = {
  Web: BrowserIcon,
  Mobile: DeviceMobileIcon,
  Backend: HardDrivesIcon,
  Database: DatabaseIcon,
};

function Skill({ skill, mirrored }) {
  const Icon = icons[skill.area];
  return (
    <li
      className={cn(
        "rounded-2xl border bg-card p-6",
        mirrored && "lg:flex lg:flex-col lg:items-end lg:text-right",
      )}
    >
      <span className="grid size-11 place-items-center rounded-lg bg-[#2b170b] text-ember">
        <Icon size={24} aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-2xl font-bold">{skill.area}</h3>
      <p className="mt-2 text-lg">{skill.text}</p>
      <p className="mt-1 text-muted-foreground">{skill.tools}</p>
    </li>
  );
}

export function About() {
  const { skills } = about;
  return (
    <>
      <SectionHeading label="About" title={about.heading}>
        {about.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </SectionHeading>
      <div className="relative isolate">
        <div
          aria-hidden="true"
          className="orb absolute top-1/2 left-1/2 -z-10 grid size-44 -translate-1/2 place-items-center rounded-full max-lg:hidden"
        >
          <span className="font-heading text-5xl font-bold text-black">PC</span>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:gap-x-[20rem] lg:gap-y-6">
          {skills.map((skill, i) => (
            <Skill key={skill.area} skill={skill} mirrored={i % 2 === 0} />
          ))}
        </ul>
      </div>
    </>
  );
}
