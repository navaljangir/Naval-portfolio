import { motion } from "framer-motion";
import { skills } from "~/data/portfolio";
import { Window, SectionLabel } from "./Window";

const rows = [
  { key: "backend" as const, label: "backend" },
  { key: "frontend" as const, label: "frontend_mobile" },
  { key: "databases" as const, label: "databases" },
  { key: "devops" as const, label: "infra" },
  { key: "ai" as const, label: "ai" },
];

export function Skills() {
  return (
    <section id="skills" className="px-5 py-14">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <SectionLabel n="02" label="stack" />
          <Window title="stack.ts" bodyClassName="p-5 font-mono text-[12px] space-y-3">
            {rows.map((r) => (
              <div key={r.key} className="grid sm:grid-cols-[130px_1fr] gap-1.5 sm:gap-4 items-baseline">
                <span className="text-[var(--color-gradient-end)]">{r.label}</span>
                <div className="flex flex-wrap gap-1.5">
                  {skills[r.key].map((skill) => (
                    <span key={skill} className="chip !text-[11px] !py-0.5">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Window>
        </motion.div>
      </div>
    </section>
  );
}
