import type { ReactNode } from "react";

/* A titled section of the page. */
export default function Section({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="pb-28">
      <div className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">{title}</h2>
        {note && <p className="font-mono text-base text-plum italic">{note}</p>}
      </div>
      {children}
    </section>
  );
}
