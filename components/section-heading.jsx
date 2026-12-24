export function SectionHeading({ label, title, children }) {
  return (
    <div className="mb-12 grid items-end gap-6 lg:mb-16 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="mb-3 font-mono text-ember">[ {label} ]</p>
        <h2 className="text-4xl leading-[1.08] font-bold tracking-[-0.025em] sm:text-6xl">
          {title}
        </h2>
      </div>
      {children && (
        <div className="max-w-[34rem] space-y-4 text-lg leading-relaxed text-muted-foreground">
          {children}
        </div>
      )}
    </div>
  );
}
