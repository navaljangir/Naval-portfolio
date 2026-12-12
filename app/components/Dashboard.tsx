import { experience } from "~/data/portfolio";
import { Hero } from "./Hero";
import { Skills } from "./Skills";
import { GitHub } from "./GitHub";
import { Contact } from "./Contact";
import { Window } from "./Window";

const bugs = [
  { name: "Stale reads after a write", impact: "~48K users", note: "A lagging MySQL replica returned old data." },
  { name: "Token invalidation", impact: "600–700 users/day", note: "Every transaction was failing for them." },
  { name: "UPI Lite registration", impact: "300–400 failures/day", note: "Daily sign-up failures on the on-device wallet." },
  { name: "Wrong records", impact: "database", note: "Incorrect transaction statuses and bad data." },
];

const current = [
  { name: "UPI Tap & Pay", stat: "6s → 2–3s", note: "Built solo: Android NFC client, Go backend and React web." },
  { name: "Device binding", stat: "51% → 78%", note: "Higher success, with Silent Mobile Verification." },
  { name: "Cohort engine", stat: "100K daily users", note: "1M users in 2 months. Teams launch cohorts with no engineering work." },
  { name: "Mandate interoperability", stat: "limited rollout", note: "Move UPI AutoPay mandates between apps." },
];

export function Dashboard() {
  return (
    <section className="relative px-5 pt-20 pb-6">
      <div className="aurora" />
      <div className="relative z-10 max-w-5xl mx-auto grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 min-w-0">
          <Hero />
        </div>
        <div className="min-w-0">
          <Skills />
        </div>

        <Window title="fixed_bugs.log" bodyClassName="p-4 space-y-3.5">
          {bugs.map((b) => (
            <div key={b.name}>
              <p className="font-mono text-[11px] text-emerald-300">✓ {b.impact}</p>
              <h3 className="text-[13px] font-medium">{b.name}</h3>
              <p className="text-[12px] text-[var(--color-muted)] leading-relaxed">{b.note}</p>
            </div>
          ))}
        </Window>

        <Window
          title="now_at_kreditbee.md"
          className="lg:col-span-2"
          bodyClassName="p-4 grid sm:grid-cols-2 gap-3"
          right={
            <a href="#experience" className="font-mono text-[var(--color-muted-foreground)] hover:text-emerald-300">
              full history
            </a>
          }
        >
          {current.map((c) => (
            <div key={c.name} className="rounded-md border border-[var(--color-border)] p-3">
              <p className="font-mono text-base text-emerald-300">{c.stat}</p>
              <h3 className="text-[13px] font-medium mt-1">{c.name}</h3>
              <p className="text-[12px] text-[var(--color-muted)] leading-relaxed">{c.note}</p>
            </div>
          ))}
          <p className="sm:col-span-2 font-mono text-[11px] text-[var(--color-muted-foreground)]">
            {experience[0].role}, {experience[0].period}
          </p>
        </Window>

        <div className="lg:col-span-2 min-w-0">
          <GitHub />
        </div>
        <div className="min-w-0">
          <Contact />
        </div>
      </div>
    </section>
  );
}
