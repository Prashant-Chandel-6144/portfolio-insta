import { cn } from "@/lib/utils";

export function DotField({ className }) {
  return <div aria-hidden="true" className={cn("dot-field absolute inset-0 -z-10", className)} />;
}
