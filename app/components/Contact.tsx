import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { personalInfo } from "~/data/portfolio";
import { Window, SectionLabel } from "./Window";

const input =
  "w-full px-3 py-2 rounded border border-[var(--color-border)] bg-[var(--color-background)] text-[13px] text-[var(--color-foreground)] placeholder-[var(--color-muted-foreground)] focus:outline-none focus:border-[var(--color-gradient-start)] transition-colors";

const row =
  "flex items-center gap-3 px-3 py-2.5 rounded border border-[var(--color-border)] hover:border-[var(--color-border-hover)] transition-colors text-[13px]";

export function Contact() {
  return (
    <section id="contact" className="px-5 py-14">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <SectionLabel n="06" label="contact" />
          <Window title="say_hi.sh" bodyClassName="p-5">
            <p className="text-[13px] text-[var(--color-muted)] mb-5">
              Got a bug that won't die, an idea, or a role you think I'd fit? I'd like to hear about it.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <a href={`mailto:${personalInfo.email}`} className={row}>
                  <Mail size={14} className="text-[var(--color-gradient-start)]" />
                  {personalInfo.email}
                </a>
                <a href={`tel:${personalInfo.phone}`} className={row}>
                  <Phone size={14} className="text-[var(--color-gradient-start)]" />
                  {personalInfo.phone}
                </a>
                <div className={row}>
                  <MapPin size={14} className="text-[var(--color-gradient-start)]" />
                  {personalInfo.location}
                </div>
              </div>

              <form action={`mailto:${personalInfo.email}`} method="GET" className="space-y-2.5">
                <input className={input} type="text" name="name" placeholder="name" required aria-label="Name" />
                <input className={input} type="email" name="email" placeholder="email" required aria-label="Email" />
                <input className={input} type="text" name="subject" placeholder="subject" required aria-label="Subject" />
                <textarea className={`${input} resize-none`} name="body" rows={3} placeholder="message" required aria-label="Message" />
                <button type="submit" className="btn-primary !py-2 !text-[13px] w-full justify-center">
                  <Send size={14} /> send
                </button>
              </form>
            </div>
          </Window>
        </motion.div>
      </div>
    </section>
  );
}
