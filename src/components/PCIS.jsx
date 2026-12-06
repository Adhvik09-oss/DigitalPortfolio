import Section from "./Section";
import { pcis } from "../data";
import EvidenceOfLearning from "./EvidenceOfLearning";

export default function PCIS() {
  return (
    <Section id="pcis" eyebrow="Program" title={pcis.heading}>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-sm border border-border bg-surface p-6">
          <p className="font-mono text-xs tracking-[0.14em] uppercase text-accent mb-3">Overview</p>
          <p className="text-muted leading-relaxed">{pcis.body}</p>
        </div>
        <div className="rounded-sm border border-border bg-surface p-6">
          <p className="font-mono text-xs tracking-[0.14em] uppercase text-accent mb-3">Goal</p>
          <p className="text-muted leading-relaxed">{pcis.goal}</p>
        </div>
      </div>
      <EvidenceOfLearning />
    </Section>
  );
}
