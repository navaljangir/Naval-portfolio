import { skills } from "~/data/portfolio";
import { Window } from "./Window";

const rows = [
  { key: "backend" as const, label: "backend" },
  { key: "frontend" as const, label: "frontend_mobile" },
  { key: "databases" as const, label: "databases" },
  { key: "devops" as const, label: "infra" },
  { key: "ai" as const, label: "ai" },
];

export function Skills() {
  return (
    <div id="skills" className="h-full scroll-mt-16">
      <Window title="stack.ts" className="h-full" bodyClassName="p-4 space-y-3">
        {rows.map((r) => (
          <div key={r.key}>
            <p className="font-mono text-[11px] text-[var(--color-gradient-end)] mb-1.5">{r.label}</p>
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
    </div>
  );
}
