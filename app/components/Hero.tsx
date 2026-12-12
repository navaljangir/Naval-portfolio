import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import { Link } from "react-router";
import type { ReactNode } from "react";
import { personalInfo } from "~/data/portfolio";
import { Window } from "./Window";

const dim = "text-[var(--color-muted-foreground)]";

const projectDirs = ["cinestream/", "wallet-app/", "web-scraper/", "code-review-ai/", "crypto-weather/"];

const blocks: { cmd: string; args?: ReactNode; out: ReactNode[] }[] = [
  {
    cmd: "whoami",
    out: [
      <>
        <span className="text-emerald-400 font-semibold">naval kishor</span> <span className={dim}>·</span>{" "}
        <span className="text-teal-300">software engineer</span> <span className={dim}>·</span>{" "}
        <span className="text-teal-300">bangalore</span>
      </>,
    ],
  },
  {
    cmd: "cat",
    args: <span className="text-teal-300">now.txt</span>,
    out: [
      <>
        building <span className="text-teal-300">UPI payments</span> at{" "}
        <span className="text-teal-300">KreditBee</span>.
      </>,
      <>
        most days: <span className="text-emerald-400">learning something new</span>, lately around{" "}
        <span className="text-emerald-300 font-semibold">AI</span>.
      </>,
    ],
  },
  {
    cmd: "ls",
    args: <span className="text-teal-300">~/side-projects</span>,
    out: [
      <span className="flex flex-wrap gap-x-4">
        {projectDirs.map((d) => (
          <a key={d} href="#projects" className="text-teal-300 hover:underline underline-offset-4">
            {d}
          </a>
        ))}
      </span>,
    ],
  },
  {
    cmd: "./status",
    args: <span className="text-teal-300">--open-to-work</span>,
    out: [
      <span className="inline-flex items-center gap-2 text-emerald-400">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        yes. say hi ↓
      </span>,
    ],
  },
];

const linkCls =
  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded border font-mono text-xs transition-colors";

export function Hero() {
  return (
    <section className="relative px-5 pt-28 pb-16">
      <div className="aurora" />
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="glow-frame">
          <Window title="naval@bangalore: ~" bodyClassName="p-5 font-mono text-[13px] leading-relaxed min-h-[320px]">
            {blocks.map((b, i) => (
              <motion.div
                key={b.cmd}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.25 + i * 0.5 }}
                className="mb-4 last:mb-0"
              >
                <p>
                  <span className="text-teal-300">❯</span> <span className="text-teal-300">{b.cmd}</span> {b.args}
                </p>
                <div className="mt-1 pl-4 text-[var(--color-muted)] space-y-0.5">
                  {b.out.map((o, j) => (
                    <p key={j}>{o}</p>
                  ))}
                </div>
              </motion.div>
            ))}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 + blocks.length * 0.5 }}
            >
              <span className="text-teal-300">❯</span>{" "}
              <span className="inline-block w-2 h-4 -mb-0.5 bg-emerald-400 animate-pulse" />
            </motion.p>
          </Window>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 + blocks.length * 0.5 }}
          className="mt-4 flex flex-wrap gap-2"
        >
          <Link to="/resume" className={`${linkCls} text-emerald-300 border-emerald-400/30 bg-emerald-400/10 hover:bg-emerald-400/20`}>
            <FileText size={13} /> resume
          </Link>
          <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className={`${linkCls} text-[var(--color-muted)] border-[var(--color-border-hover)] hover:text-emerald-300 hover:border-emerald-400/50`}>
            <Github size={13} /> github
          </a>
          <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className={`${linkCls} text-[var(--color-muted)] border-[var(--color-border-hover)] hover:text-emerald-300 hover:border-emerald-400/50`}>
            <Linkedin size={13} /> linkedin
          </a>
          <a href={`mailto:${personalInfo.email}`} className={`${linkCls} text-[var(--color-muted)] border-[var(--color-border-hover)] hover:text-emerald-300 hover:border-emerald-400/50`}>
            <Mail size={13} /> email
          </a>
        </motion.div>
      </div>
    </section>
  );
}
