import { personalInfo } from "~/data/portfolio";
import { Window } from "./Window";

const GITHUB_USERNAME = "navaljangir";

export function GitHub() {
  return (
    <div id="github" className="h-full scroll-mt-16">
      <Window title={`github.com/${GITHUB_USERNAME}`} className="h-full" bodyClassName="p-4">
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
          <span className="font-mono text-xs group-hover:text-emerald-300 transition-colors">
            @{GITHUB_USERNAME}
          </span>
        </a>
        <div className="overflow-x-auto rounded bg-[#161b22] p-3">
          <img
            src={`https://ghchart.rshah.org/40c463/${GITHUB_USERNAME}`}
            alt={`${GITHUB_USERNAME}'s GitHub contribution chart`}
            className="min-w-[540px] w-full h-auto invert brightness-[0.85] hue-rotate-180"
          />
        </div>
        <p className="font-mono text-[11px] text-[var(--color-muted-foreground)] mt-3">
          # contributions in the last year
        </p>
      </Window>
    </div>
  );
}
