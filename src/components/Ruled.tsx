import type { CSSProperties, ReactNode } from "react";

type Props = {
  children?: ReactNode;
  small?: boolean;
  /** Animate the handwriting in (used by the hero timeline). */
  write?: boolean;
  lang?: string;
  indent?: string;
  className?: string;
};

/**
 * One row of a four-line handwriting copybook (red, blue, blue, red) with
 * optional handwriting resting on the third line.
 */
export function Ruled({
  children,
  small,
  write,
  lang,
  indent,
  className = "",
}: Props) {
  return (
    <span
      className={`ruled ${small ? "ruled-sm" : ""} ${className}`}
      data-rule={write ? "" : undefined}
      style={indent ? ({ "--indent": indent } as CSSProperties) : undefined}
    >
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      {children && (
        <span
          className="ruled-text"
          lang={lang}
          data-write={write ? "" : undefined}
        >
          {children}
        </span>
      )}
    </span>
  );
}
