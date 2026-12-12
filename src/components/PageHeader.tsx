import type { ReactNode } from "react";

type Props = {
  title: string;
  lede: ReactNode;
  children?: ReactNode;
};

/** Page title and a short lede. */
export function PageHeader({ title, lede, children }: Props) {
  return (
    <header className="border-b border-rule-blue pt-10 pb-10 md:pt-16 md:pb-14">
      <div className="shell">
        <h1 className="max-w-[18ch] text-[clamp(2.35rem,8vw,4.75rem)] leading-[1.04]">
          {title}
        </h1>
        <p className="mt-6 max-w-[58ch] text-lg text-ink-soft md:text-xl">{lede}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
