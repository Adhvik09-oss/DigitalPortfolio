import { Mail, ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { profile } from "../data";

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.48 2 2 6.58 2 12.21c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.46-1.19-1.11-1.51-1.11-1.51-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.05 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 2.5-.35c.85 0 1.7.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.71 1.03 1.62 1.03 2.74 0 3.92-2.34 4.78-4.57 5.04.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.21C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  );
}

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Let's Connect" title="Get In Touch">
      <div className="grid sm:grid-cols-2 gap-4">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="group rounded-sm border border-border bg-surface p-6 flex items-center justify-between hover:border-accent/40 transition-colors"
        >
          <span className="flex items-center gap-3">
            <LinkedinIcon className="text-accent" />
            <span className="text-text font-medium">LinkedIn Profile</span>
          </span>
          <ArrowUpRight className="text-dim group-hover:text-accent transition-colors" size={18} />
        </a>

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="group rounded-sm border border-border bg-surface p-6 flex items-center justify-between hover:border-accent/40 transition-colors"
        >
          <span className="flex items-center gap-3">
            <GithubIcon className="text-accent" />
            <span className="text-text font-medium">GitHub</span>
          </span>
          <ArrowUpRight className="text-dim group-hover:text-accent transition-colors" size={18} />
        </a>

        <a
          href={`mailto:${profile.email}`}
          className="group rounded-sm border border-border bg-surface p-6 flex items-center justify-between hover:border-accent/40 transition-colors sm:col-span-2"
        >
          <span className="flex items-center gap-3">
            <Mail className="text-accent" size={20} />
            <span className="text-text font-medium">{profile.email}</span>
          </span>
          <ArrowUpRight className="text-dim group-hover:text-accent transition-colors" size={18} />
        </a>
      </div>
      <footer className="mt-24 text-center font-mono text-xs tracking-[0.14em] uppercase text-dim">
        © {new Date().getFullYear()} {profile.name} — Built for PCIS
      </footer>
    </Section>
  );
}
