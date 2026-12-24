import { CheckIcon, CloudCheckIcon, DeviceMobileIcon, FlagIcon, XIcon } from "@phosphor-icons/react/ssr";

import { cn } from "@/lib/utils";

function Feature({ title, text, className, children }) {
  return (
    <li className={cn("flex flex-col justify-between gap-10 overflow-hidden rounded-3xl p-6 sm:p-8", className)}>
      <div aria-hidden="true" className="grid min-h-52 flex-1 place-items-center">
        {children}
      </div>
      <div>
        <h3 className="text-2xl font-semibold tracking-[-0.015em]">{title}</h3>
        <p className="mt-2 max-w-[32rem] leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </li>
  );
}

function ServerClock() {
  const node = "grid size-14 shrink-0 place-items-center rounded-2xl bg-secondary text-azure sm:size-24";
  return (
    <div className="flex w-full max-w-md items-center">
      <div className={node}>
        <CloudCheckIcon className="size-7 sm:size-10" />
      </div>
      <div className="h-0.5 flex-1 bg-azure/35" />
      <div className="rounded-full bg-foreground px-4 py-3 text-xl font-semibold text-background tabular-nums sm:px-5 sm:text-3xl">
        24:18
      </div>
      <div className="h-0.5 flex-1 bg-azure/35" />
      <div className={node}>
        <DeviceMobileIcon className="size-7 sm:size-10" />
      </div>
    </div>
  );
}

function Navigator() {
  const flagged = [4, 9];
  return (
    <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
      {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => (
        <span
          key={n}
          className={cn(
            "grid size-10 sm:size-11 place-items-center rounded-xl bg-[#134257] font-semibold tabular-nums",
            n < 11 && "bg-azure text-background",
            n === 11 && "outline-2 outline-offset-2 outline-foreground",
            flagged.includes(n) && "bg-mint text-background",
          )}
        >
          {flagged.includes(n) ? <FlagIcon size={20} weight="fill" /> : n}
        </span>
      ))}
    </div>
  );
}

function Lifecycle() {
  const steps = ["Draft", "Published", "Closed"];
  return (
    <div className="grid w-full max-w-60 gap-2">
      {steps.map((step, i) => (
        <div
          key={step}
          className={cn(
            "flex items-center justify-between rounded-2xl bg-[#134257] px-5 py-4 text-lg font-semibold",
            i === 1 && "bg-foreground text-background",
            i === 2 && "text-muted-foreground",
          )}
        >
          {step}
          {i === 0 && <CheckIcon size={20} weight="bold" className="text-azure" />}
          {i === 1 && <span className="size-2.5 rounded-full bg-[#0c8f80]" />}
        </div>
      ))}
    </div>
  );
}

function Review() {
  const rows = [
    { q: "15 × 4", a: "60", ok: true },
    { q: "7² − 9", a: "42", ok: false, fix: "40" },
    { q: "96 ÷ 8", a: "12", ok: true },
  ];
  return (
    <div className="w-full max-w-md divide-y divide-[#2b3f74] rounded-2xl bg-secondary px-5 text-lg tabular-nums">
      {rows.map((row) => (
        <div key={row.q} className="flex items-center gap-3 py-4">
          <span className="flex-1 font-semibold">{row.q}</span>
          <span className={cn(!row.ok && "text-destructive line-through")}>{row.a}</span>
          {row.fix && <span className="font-semibold">{row.fix}</span>}
          <span
            className={cn(
              "grid size-7 place-items-center rounded-full text-background",
              row.ok ? "bg-mint" : "bg-destructive",
            )}
          >
            {row.ok ? <CheckIcon size={16} weight="bold" /> : <XIcon size={16} weight="bold" />}
          </span>
        </div>
      ))}
    </div>
  );
}

export function MathSprintFeatures() {
  return (
    <ul className="grid gap-4 lg:grid-cols-5 lg:gap-5">
      <Feature
        className="bg-sky-wash lg:col-span-3"
        title="The server keeps the time"
        text="Every countdown comes from the server, so changing the clock on a phone doesn’t buy extra minutes."
      >
        <ServerClock />
      </Feature>
      <Feature
        className="bg-mint-wash lg:col-span-2"
        title="Flag it and come back"
        text="Students can see what’s answered, jump around, and resume an attempt where they left it."
      >
        <Navigator />
      </Feature>
      <Feature
        className="bg-mint-wash lg:col-span-2"
        title="Teachers run the test"
        text="They build a question bank, set the schedule, then publish and close each test."
      >
        <Lifecycle />
      </Feature>
      <Feature
        className="bg-sky-wash lg:col-span-3"
        title="Every answer gets reviewed"
        text="Students go back over each question. Teachers can grade by hand where an answer needs it."
      >
        <Review />
      </Feature>
    </ul>
  );
}
