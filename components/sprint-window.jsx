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

export function SprintWindow() {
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
      className="rounded-2xl border bg-black/60 p-2 text-left shadow-[0_0_90px_-20px_rgb(255_100_20/0.35)]"
    >
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="flex h-12 items-center justify-between gap-4 border-b px-4">
          <div aria-hidden="true" className="flex gap-2">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
          </div>
          <p className="font-mono text-sm whitespace-nowrap text-muted-foreground">MathSprint demo</p>
          <p
            role="timer"
            aria-label={`${left} seconds left`}
            className={cn(
              "flex items-center gap-1.5 font-mono font-medium tabular-nums",
              left <= 10 && "text-destructive",
            )}
          >
            <TimerIcon size={18} aria-hidden="true" />
            {clock(left)}
          </p>
        </div>

        <div className="grid md:grid-cols-[14rem_1fr]">
          <div className="border-b p-4 md:border-r md:border-b-0">
            <div className="flex items-center gap-2.5 max-md:hidden">
              <Image
                src="/mathsprint-icon.webp"
                alt=""
                width={36}
                height={36}
                className="rounded-lg"
              />
              <h2 className="text-lg font-semibold">MathSprint</h2>
            </div>
            <ol aria-label="Questions" className="flex gap-1.5 md:mt-5 md:flex-col">
              {QUESTIONS.map((q, i) => {
                const answered = finished ? i < index || picked !== null : i < index;
                const current = !finished && i === index;
                return (
                  <li
                    key={q.prompt}
                    aria-current={current ? "step" : undefined}
                    className={cn(
                      "flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-muted-foreground md:justify-between",
                      current && "bg-[#2b170b] text-[#ff9a5c]",
                    )}
                  >
                    <span>
                      <span className="max-md:hidden">Question </span>
                      {i + 1}
                    </span>
                    {answered && (
                      <CheckIcon size={16} weight="bold" className="max-md:hidden" aria-label="Answered" />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="flex h-[23rem] flex-col p-4 sm:p-6">
            {finished ? (
              <div className="grid flex-1 place-content-center justify-items-center text-center">
                <p
                  ref={result}
                  tabIndex={-1}
                  className="font-heading text-8xl font-bold tracking-tight outline-none"
                >
                  {score}/{QUESTIONS.length}
                </p>
                <p className="mt-3 text-lg text-muted-foreground">
                  {timedOut ? "Time ran out." : `Finished with ${left} seconds left.`}
                </p>
                <button
                  type="button"
                  onClick={restart}
                  className="pressable mt-7 h-12 cursor-pointer rounded-lg bg-ember px-6 font-semibold text-black hover:bg-[#ff9450]"
                >
                  Play again
                </button>
              </div>
            ) : (
              <>
                <div
                  aria-live="polite"
                  aria-atomic="true"
                  className="grid flex-1 place-content-center text-center"
                >
                  <p className="text-muted-foreground">
                    Question {index + 1} of {QUESTIONS.length}
                  </p>
                  <p className="mt-1 font-heading text-6xl font-bold tracking-tight sm:text-7xl">
                    {question.prompt}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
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
                          "pressable flex h-16 items-center gap-3 rounded-xl border bg-secondary px-4 text-xl font-semibold sm:gap-4 sm:px-5",
                          picked === null && "cursor-pointer hover:border-ember",
                          right && "border-good bg-[#0b2a1d] text-good",
                          wrong && "border-destructive bg-[#331115] text-destructive",
                        )}
                      >
                        <span className="font-mono text-base font-normal text-muted-foreground">
                          {LETTERS[i]}
                        </span>
                        {value}
                        {right && (
                          <CheckIcon className="ml-auto" size={22} weight="bold" aria-hidden="true" />
                        )}
                        {wrong && (
                          <XIcon className="ml-auto" size={22} weight="bold" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
