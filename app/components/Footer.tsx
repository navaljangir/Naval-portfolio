import { personalInfo } from "~/data/portfolio";

export function Footer() {
  return (
    <footer className="px-5 py-8 border-t border-[var(--color-border)]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-[var(--color-muted-foreground)]">
        <p>
          © {new Date().getFullYear()} {personalInfo.name.toLowerCase()} · built with react router 7
        </p>
        <p>
          <span className="text-[var(--color-gradient-start)]">❯</span> exit 0
        </p>
      </div>
    </footer>
  );
}
