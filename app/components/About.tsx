import { motion } from "framer-motion";
import { personalInfo } from "~/data/portfolio";
import { Window, SectionLabel } from "./Window";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
  viewport: { once: true, margin: "-40px" },
});

/** Words in the about text that get a colour. */
const highlights: Record<string, string> = {
  "how things work": "text-emerald-300",
  "where they break": "text-emerald-300",
  Frontpage: "text-[var(--color-foreground)]",
  "UPI payments": "text-[var(--color-foreground)]",
  KreditBee: "text-[var(--color-foreground)]",
  "real problems": "text-emerald-300",
};
const pattern = new RegExp(`(${Object.keys(highlights).join("|")})`, "g");

const facts = [
  { key: "company", value: "KreditBee" },
  { key: "team", value: "UPI" },
  { key: "city", value: "Bangalore" },
  { key: "writes", value: "Go, TypeScript" },
  { key: "loves", value: "debugging" },
  { key: "status", value: "open to work" },
];

const work = [
  {
    name: "testing",
    note: "Test cases, plus integration and end-to-end tests across the front end and back end.",
  },
  {
    name: "simulators",
    note: "A stand-in for the NPCI common library (the MPIN screen) and a mock PSP, so the real app can run full scenarios in testing.",
  },
  {
    name: "emulators",
    note: "Multi-emulator setups for testing payments, with Frida patches so UPI Lite and biometric flows run without the real hardware.",
  },
  {
    name: "fixes",
    note: "Wrong statuses and bad records in the database, compliance issues, and production failures.",
  },
  {
    name: "docs & tools",
    note: "Documented the UPI system and built tooling around it, so more of the work can be automated.",
  },
];

export function About() {
  return (
    <section id="about" className="px-5 py-14">
      <div className="max-w-4xl mx-auto">
        <motion.div {...reveal()}>
          <SectionLabel n="01" label="about" />
        </motion.div>

        <div className="grid md:grid-cols-12 gap-4">
          <motion.div {...reveal(0.05)} className="md:col-span-7">
            <Window title="about.md" className="h-full" bodyClassName="p-5">
              <p className="text-sm text-[var(--color-foreground)]/80 leading-7 whitespace-pre-line">
                {personalInfo.about.split(pattern).map((part, i) =>
                  highlights[part] ? (
                    <span key={i} className={`${highlights[part]} font-medium`}>{part}</span>
                  ) : (
                    part
                  )
                )}
              </p>
            </Window>
          </motion.div>

          <motion.div {...reveal(0.1)} className="md:col-span-5">
            <Window title="now.json" className="h-full" bodyClassName="p-5">
              <div className="font-mono text-[12px] leading-7 text-[var(--color-muted-foreground)]">
                <p>{"{"}</p>
                {facts.map((f, i) => (
                  <p key={f.key} className="pl-4 rounded hover:bg-white/5 transition-colors">
                    <span className="inline-block w-[92px] text-[var(--color-gradient-end)]">"{f.key}":</span>
                    <span className="text-emerald-300">"{f.value}"</span>
                    {i < facts.length - 1 && ","}
                  </p>
                ))}
                <p>{"}"}</p>
              </div>
            </Window>
          </motion.div>


          <motion.div {...reveal(0.15)} className="md:col-span-12">
            <Window title="beyond_features.md" bodyClassName="p-5">
              <div className="grid sm:grid-cols-2 gap-5">
                {work.map((item) => (
                  <div key={item.name}>
                    <h3 className="font-mono text-[12px] text-emerald-300 mb-1.5">## {item.name}</h3>
                    <p className="text-[13px] text-[var(--color-muted)] leading-relaxed">{item.note}</p>
                  </div>
                ))}
              </div>
            </Window>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
