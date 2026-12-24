"use client";

import { CheckIcon, TimerIcon, XIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const LIMIT = 30;
const LETTERS = ["A", "B", "C", "D"];
const QUESTIONS = [
  { prompt: "17 + 26", answer: 43, options: [33, 43, 42, 53] },
  { prompt: "8 × 7", answer: 56, options: [54, 63, 48, 56] },
  { prompt: "91 − 34", answer: 57, options: [57, 67, 55, 63] },
  { prompt: "144 ÷ 12", answer: 12, options: [14, 11, 12, 16] },
  { prompt: "√81 + 6", answer: 15, options: [13, 14, 17, 15] },
];
const FRESH = { index: 0, picked: null, score: 0, startedAt: null, finished: false, timedOut: false };

const clock = (s) => `0:${String(s).padStart(2, "0")}`;

export function SprintPhone() {
  const [run, setRun] = useState(FRESH);
  const [left, setLeft] = useState(LIMIT);
  const root = useRef(null);
  const result = useRef(null);
  const firstOption = useRef(null);
  const hadFocus = useRef(false);
  const { index, picked, score, startedAt, finished, timedOut } = run;
  const question = QUESTIONS[index];

  // Count down from the first answer.
  useEffect(() => {
    if (startedAt === null || finished) return;
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.ceil(LIMIT - (performance.now() - startedAt) / 1000));
      setLeft(remaining);
      if (remaining > 0) return;
      setRun((r) =>
        // The last answer was in before time ran out, so let it finish normally.
        r.picked !== null && r.index === QUESTIONS.length - 1
          ? r
          : { ...r, finished: true, timedOut: true },
      );
    }, 200);
    return () => clearInterval(id);
  }, [startedAt, finished]);

  // Show the marked answer briefly, then move on.
  useEffect(() => {
    if (picked === null || finished) return;
    const id = setTimeout(() => {
      setRun((r) =>
        r.index === QUESTIONS.length - 1
          ? { ...r, finished: true }
          : { ...r, index: r.index + 1, picked: null },
      );
    }, 650);
    return () => clearTimeout(id);
  }, [picked, finished]);

  // The option buttons and "Play again" replace each other. Keep keyboard
  // focus in the phone when that happens, without stealing it from elsewhere.
  useEffect(() => {
    if (!hadFocus.current) return;
    (finished ? result : firstOption).current?.focus({ preventScroll: true });
  }, [finished]);

  let announcement = "";
  if (finished) {
    announcement = `${timedOut ? "Time ran out." : "Finished."} You got ${score} of ${QUESTIONS.length} right.`;
  } else if (picked !== null) {
    announcement =
      picked === question.answer ? "Correct." : `Incorrect, the answer is ${question.answer}.`;
  }

  function choose(value, now) {
    if (picked !== null) return;
    setRun({
      ...run,
      picked: value,
      score: score + (value === question.answer ? 1 : 0),
      startedAt: startedAt ?? now,
    });
  }

  function restart() {
    setRun(FRESH);
    setLeft(LIMIT);
  }

  return (
    <section
      ref={root}
      onFocus={() => (hadFocus.current = true)}
      onBlur={(event) => {
        // relatedTarget is null when the focused button is removed or the page
        // loses focus; only a real move elsewhere should clear this.
        if (event.relatedTarget && !root.current.contains(event.relatedTarget)) {
          hadFocus.current = false;
        }
      }}
      aria-label="Playable MathSprint demo"
      className="w-full max-w-[21rem] rounded-[2.75rem] border border-[#3b518c] bg-[#0f1b40] p-2.5 shadow-[0_40px_80px_-20px_rgb(0_2_16/0.8)]"
    >
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <div className="flex h-[36rem] flex-col rounded-[2.2rem] bg-background p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Image
              src="/mathsprint-icon.webp"
              alt=""
              width={36}
              height={36}
              className="rounded-[0.6rem]"
            />
            <h2 className="font-semibold">MathSprint</h2>
          </div>
          <p
            role="timer"
            aria-label={`${left} seconds left`}
            className={cn(
              "flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 font-semibold tabular-nums",
              left <= 10 && "bg-[#451a2e] text-destructive",
            )}
          >
            <TimerIcon size={18} weight="bold" aria-hidden="true" />
            {clock(left)}
          </p>
        </div>

        {finished ? (
          <div className="flex flex-1 flex-col">
            <div className="grid flex-1 place-content-center justify-items-center text-center">
              <p
                ref={result}
                tabIndex={-1}
                className="text-7xl font-semibold tracking-tight outline-none"
              >
                {score}/{QUESTIONS.length}
              </p>
              <p className="mt-3 text-lg text-muted-foreground">
                {timedOut ? "Time ran out." : `Finished with ${left} seconds left.`}
              </p>
            </div>
            <button
              type="button"
              onClick={restart}
              className="pressable h-14 cursor-pointer rounded-2xl bg-primary text-lg font-semibold text-primary-foreground hover:bg-[#7bf0e1]"
            >
              Play again
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              {QUESTIONS.map((q, i) => (
                <span
                  key={q.prompt}
                  className={cn(
                    "h-1.5 flex-1 rounded-full bg-secondary transition-colors duration-200",
                    (i < index || (i === index && picked !== null)) && "bg-azure",
                  )}
                />
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true" className="grid flex-1 place-content-center text-center">
              <p className="text-sm text-muted-foreground">
                Question {index + 1} of {QUESTIONS.length}
              </p>
              <p className="mt-1 text-5xl font-semibold tracking-tight">
                {question.prompt}
              </p>
            </div>
            <div className="grid gap-2.5">
              {question.options.map((value, i) => {
                const right = picked !== null && value === question.answer;
                const wrong = picked === value && value !== question.answer;
                return (
                  <button
                    key={LETTERS[i]}
                    ref={i === 0 ? firstOption : undefined}
                    type="button"
                    aria-disabled={picked !== null}
                    onClick={(event) => choose(value, event.timeStamp)}
                    className={cn(
                      "pressable flex h-14 items-center gap-4 rounded-2xl border-2 border-transparent bg-[#101d44] px-4 text-lg font-semibold tabular-nums",
                      picked === null && "cursor-pointer hover:border-azure",
                      right && "border-mint bg-[#0a3a41] text-[#a5f7ea]",
                      wrong && "border-destructive bg-[#451a2e] text-destructive",
                    )}
                  >
                    <span className="w-4 text-base font-medium text-muted-foreground">
                      {LETTERS[i]}
                    </span>
                    {value}
                    {right && <CheckIcon className="ml-auto" size={22} weight="bold" aria-hidden="true" />}
                    {wrong && <XIcon className="ml-auto" size={22} weight="bold" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
