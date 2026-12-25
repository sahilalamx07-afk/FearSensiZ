import type { ReactNode } from 'react';

export default function PageHead({
  kicker,
  title,
  desc,
}: {
  kicker?: string;
  title: string;
  desc?: ReactNode;
}) {
  return (
    <header className="mb-10 max-w-2xl">
      {kicker && <div className="kicker">{kicker}</div>}
      <h1 className="mt-4 font-display text-[clamp(30px,5vw,50px)] font-semibold text-balance">{title}</h1>
      {desc && <p className="mt-4 text-[15px] leading-relaxed text-muted">{desc}</p>}
    </header>
  );
}
