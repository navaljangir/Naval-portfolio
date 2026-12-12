import { Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { personalInfo } from "~/data/portfolio";
import { Window } from "./Window";

const row =
  "flex items-center gap-2.5 px-3 py-2 rounded border border-[var(--color-border)] hover:border-emerald-400/50 transition-colors text-[12px] break-all";
const icon = "shrink-0 text-[var(--color-gradient-start)]";

export function Contact() {
  return (
    <div id="contact" className="h-full scroll-mt-16">
      <Window title="say_hi.sh" className="h-full" bodyClassName="p-4 space-y-2">
        <p className="text-[12px] text-[var(--color-muted)] leading-relaxed pb-1">
          Got a bug that won't die, an idea, or a role you think I'd fit?
        </p>
        <a href={`mailto:${personalInfo.email}`} className={row}>
          <Mail size={13} className={icon} /> {personalInfo.email}
        </a>
        <a href={`tel:${personalInfo.phone}`} className={row}>
          <Phone size={13} className={icon} /> {personalInfo.phone}
        </a>
        <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className={row}>
          <Linkedin size={13} className={icon} /> LinkedIn
        </a>
        <p className={row}>
          <MapPin size={13} className={icon} /> {personalInfo.location}
        </p>
      </Window>
    </div>
  );
}
