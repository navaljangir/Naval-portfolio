import { Link } from "react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "stack" },
  { href: "#experience", label: "work" },
  { href: "#projects", label: "projects" },
  { href: "#github", label: "github" },
  { href: "#contact", label: "contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass !border-x-0 !border-t-0">
      <nav className="max-w-4xl mx-auto px-5 h-12 flex items-center justify-between font-mono text-xs">
        <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
          <span className="text-[var(--color-gradient-start)]">~</span>
          <span className="text-[var(--color-muted)]">/</span>
          <span>nk</span>
          <span className="w-1.5 h-3.5 bg-[var(--color-gradient-start)] ml-0.5 animate-pulse" />
        </Link>

        <ul className="hidden md:flex items-center gap-5">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors"
              >
                <span className="text-[var(--color-muted-foreground)]">./</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <Link
          to="/resume"
          className="hidden md:inline-flex px-3 py-1 rounded border border-[var(--color-border-hover)] hover:border-[var(--color-gradient-start)] hover:text-[var(--color-gradient-start)] transition-colors"
        >
          resume.pdf
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-1 text-[var(--color-muted)]"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden border-t border-white/10 px-5 py-3 flex flex-col gap-3 font-mono text-xs">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="text-[var(--color-muted)]">
                ./{l.label}
              </a>
            </li>
          ))}
          <li>
            <Link to="/resume" onClick={() => setOpen(false)} className="text-[var(--color-gradient-start)]">
              resume.pdf
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
