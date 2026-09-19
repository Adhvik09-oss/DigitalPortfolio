import { motion } from "framer-motion";
import Section from "./Section";
import { career } from "../data";

export default function CareerForecast() {
  return (
    <Section id="career" eyebrow="Career Exploration" title={career.pathway}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {career.outlook.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-sm border border-border bg-surface p-5 text-center"
          >
            <p className="text-2xl md:text-3xl font-semibold text-gradient">{stat.value}</p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.12em] uppercase text-dim">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mb-10">
        <p className="font-mono text-xs tracking-[0.14em] uppercase text-accent mb-4">
          Key Skills
        </p>
        <div className="flex flex-wrap gap-2">
          {career.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-sm border border-border bg-surface-2 px-3 py-1.5 font-mono text-xs text-muted"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div>
        <p className="font-mono text-xs tracking-[0.14em] uppercase text-accent mb-6">
          Forecast Timeline
        </p>
        <div className="relative border-l border-border ml-3">
          {career.timeline.map((step, i) => (
            <motion.div
              key={step.year}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pl-8 pb-8 last:pb-0"
            >
              <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-accent" />
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-accent mb-1">
                {step.year}
              </p>
              <p className="text-muted">{step.milestone}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
