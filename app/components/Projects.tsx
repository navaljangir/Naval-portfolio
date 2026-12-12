import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { projects } from "~/data/portfolio";
import { Window, SectionLabel } from "./Window";

export function Projects() {
  return (
    <section id="projects" className="px-5 py-14">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <SectionLabel n="04" label="projects" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              className={i === 0 ? "md:col-span-2" : ""}
            >
              <Window title={`${p.id}/README.md`} className="h-full card-hover" bodyClassName="p-5 flex flex-col h-full">
                <h3 className="text-sm font-semibold">{p.title}</h3>
                <p className="font-mono text-[11px] text-[var(--color-muted-foreground)] mb-2">{p.subtitle}</p>
                <p className="text-[13px] text-[var(--color-muted)] leading-relaxed mb-4 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.technologies.slice(0, 6).map((t) => (
                    <span key={t} className="chip !text-[11px] !py-0.5">{t}</span>
                  ))}
                </div>
                <div className="flex gap-4 font-mono text-[11px]">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors">
                      <Github size={12} /> code
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[var(--color-gradient-start)] hover:opacity-80 transition-opacity">
                      live demo <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              </Window>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
