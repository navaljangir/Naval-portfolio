import type { ReactNode } from "react";

interface WindowProps {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  right?: ReactNode;
}

/** Small macOS-style window used as the building block for every tile. */
export function Window({ title, children, className = "", bodyClassName = "p-4", right }: WindowProps) {
  return (
    <div
      className={`win ${className}`}>
      <div className="win-bar">
        <span className="win-dot bg-[#ff5f57]" />
        <span className="win-dot bg-[#febc2e]" />
        <span className="win-dot bg-[#28c840]" />
        <span
          className="ml-2 font-mono text-[11px] text-[var(--color-muted-foreground)] truncate"
        >
          {title}
        </span>
        {right && <span className="ml-auto text-[11px]">{right}</span>}
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

export function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-muted-foreground)] mb-3">
      <span className="text-[var(--color-gradient-start)]">{n}</span> / {label}
    </p>
  );
}
