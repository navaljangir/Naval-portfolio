import { motion } from "framer-motion";
import { personalInfo } from "~/data/portfolio";
import { Window, SectionLabel } from "./Window";

const GITHUB_USERNAME = "navaljangir";

export function GitHub() {
  return (
    <section id="github" className="px-5 py-14">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <SectionLabel n="05" label="github" />
          <Window title={`github.com/${GITHUB_USERNAME}`} bodyClassName="p-5">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 mb-4 group w-fit"
            >
              <img
                src={`https://github.com/${GITHUB_USERNAME}.png`}
                alt={GITHUB_USERNAME}
                className="w-9 h-9 rounded-full border border-[var(--color-border)]"
              />
              <span className="font-mono text-xs">
                @{GITHUB_USERNAME}
                <span className="text-[var(--color-muted-foreground)] group-hover:text-[var(--color-gradient-start)] transition-colors"> →</span>
              </span>
            </a>
            <div className="overflow-x-auto rounded bg-[#161b22] p-3">
              <img
                src={`https://ghchart.rshah.org/40c463/${GITHUB_USERNAME}`}
                alt={`${GITHUB_USERNAME}'s GitHub contribution chart`}
                className="min-w-[640px] w-full h-auto invert brightness-[0.85] hue-rotate-180"
              />
            </div>
            <p className="font-mono text-[11px] text-[var(--color-muted-foreground)] mt-3">
              # contributions in the last year
            </p>
          </Window>
        </motion.div>
      </div>
    </section>
  );
}
