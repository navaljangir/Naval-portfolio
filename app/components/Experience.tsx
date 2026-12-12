import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, ExternalLink } from "lucide-react";
import { experience } from "~/data/portfolio";
import { Window, SectionLabel } from "./Window";

/** One colour per job, newest first. */
const colors = ["#34d399", "#2dd4bf"];

function Commit({
  title,
  highlights,
  website,
  color,
  defaultOpen,
}: {
  title: string;
  highlights: string[];
  website: string | null;
  color: string;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="relative">
      {/* node on the side branch */}
      <span
        className="absolute -left-[29px] top-[5px] w-[9px] h-[9px] rounded-full transition-colors"
        style={{ border: `2px solid ${color}`, background: open ? color : "var(--color-card)" }}
      />
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex items-center gap-2 text-left group"
      >
        <ChevronRight
          size={12}
          className={`text-[var(--color-muted-foreground)] transition-transform ${open ? "rotate-90" : ""}`}
        />
        <span className="font-mono text-[12px] group-hover:text-[var(--color-gradient-start)] transition-colors">
          {title}
        </span>
        <span className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
          +{highlights.length}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <ul className="pt-2.5 pl-5 space-y-2">
              {highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-[13px] text-[var(--color-muted)] leading-relaxed">
                  <span className="font-mono select-none" style={{ color }}>+</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-5 mt-2 inline-flex items-center gap-1 text-[11px] font-mono text-[var(--color-muted-foreground)] hover:text-[var(--color-gradient-start)] transition-colors"
              >
                <ExternalLink size={10} /> {website.replace("https://", "")}
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="px-5 py-14">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <SectionLabel n="02" label="work" />

          <Window title="git log --graph --work" bodyClassName="p-5 sm:p-6">
            <div className="relative">
              {/* main line */}
              <div className="absolute left-[5px] top-2 bottom-2 w-px bg-[var(--color-border-hover)]" />

              {experience.map((exp, i) => {
                const color = colors[i % colors.length];
                return (
                  <div key={exp.company} className="pb-8">
                    {/* head commit on the main line */}
                    <div className="relative pl-8">
                      <span
                        className="absolute left-0 top-[5px] w-[11px] h-[11px] rounded-full"
                        style={{ background: color, boxShadow: `0 0 12px ${color}99` }}
                      />
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[15px] font-semibold hover:opacity-80 transition-opacity"
                        >
                          {exp.company}
                        </a>
                        <span
                          className="font-mono text-[10px] px-1.5 py-0.5 rounded border"
                          style={{ color, borderColor: `${color}55` }}
                        >
                          {i === 0 ? "HEAD → now" : (exp.badge ?? "merged")}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--color-muted-foreground)] sm:ml-auto">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-[12px] text-[var(--color-muted)] mt-0.5">{exp.role}</p>
                    </div>

                    {/* side branch */}
                    <div className="relative ml-[5px] mt-1">
                      <svg width="24" height="22" className="block" aria-hidden="true">
                        <path d="M0.5 0 C0.5 14 20.5 8 20.5 22" fill="none" stroke={color} strokeWidth="1.5" />
                      </svg>
                      <div className="relative ml-5 pl-6 py-2 space-y-4">
                        <div className="absolute left-0 top-0 bottom-0 w-[1.5px]" style={{ background: color }} />
                        {exp.sections.map((s) => (
                          <Commit
                            key={s.title}
                            title={s.title}
                            highlights={s.highlights}
                            website={s.website}
                            color={color}
                            defaultOpen
                          />
                        ))}
                      </div>
                      <svg width="24" height="22" className="block" aria-hidden="true">
                        <path d="M20.5 0 C20.5 14 0.5 8 0.5 22" fill="none" stroke={color} strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                );
              })}

              {/* first commit */}
              <div className="relative pl-8">
                <span className="absolute left-0 top-[3px] w-[11px] h-[11px] rounded-full border-2 border-[var(--color-muted-foreground)] bg-[var(--color-card)]" />
                <p className="font-mono text-[11px] text-[var(--color-muted-foreground)]">
                  init: joined Frontpage as an intern · April 2025
                </p>
              </div>
            </div>
          </Window>
        </motion.div>
      </div>
    </section>
  );
}
