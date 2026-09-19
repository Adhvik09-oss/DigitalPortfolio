import { Download, FileText } from "lucide-react";
import Section from "./Section";
import { profile } from "../data";

export default function Resume() {
  return (
    <Section id="resume" eyebrow="Credentials" title="Resume">
      <div className="rounded-sm border border-border bg-surface p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-sm border border-border bg-surface-2 flex items-center justify-center">
            <FileText className="text-accent" size={22} />
          </div>
          <div>
            <p className="text-text font-medium">{profile.name} — Resume.pdf</p>
            <p className="text-dim text-sm font-mono">PDF · updated 2026</p>
          </div>
        </div>
        <a
          href={profile.resumeFile}
          download
          className="inline-flex items-center gap-2 rounded-sm border border-accent/40 bg-accent/10 px-5 py-2.5 font-mono text-xs tracking-[0.12em] uppercase text-accent hover:bg-accent/20 transition-colors"
        >
          <Download size={16} /> Download
        </a>
      </div>

      <div className="mt-6 rounded-sm border border-border bg-surface overflow-hidden aspect-[8.5/6] md:aspect-[8.5/4]">
        <iframe
          src={profile.resumeFile}
          title="Resume preview"
          className="w-full h-full"
        />
      </div>
    </Section>
  );
}
