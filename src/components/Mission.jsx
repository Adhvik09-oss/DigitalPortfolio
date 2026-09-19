import Section from "./Section";
import { mission } from "../data";

export default function Mission() {
  return (
    <Section id="mission" eyebrow="In My Own Words" title={mission.heading}>
      <p className="text-xl md:text-2xl leading-relaxed text-muted max-w-3xl">
        {mission.body}
      </p>
    </Section>
  );
}
