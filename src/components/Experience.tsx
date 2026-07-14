import { motion } from "framer-motion";
import { experience } from "../data/portfolio";
import { Section, SectionHeading } from "./ui";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="// experience" title="Where I've worked" />

      <div className="space-y-8">
        {experience.map((job, i) => (
          <motion.div
            key={job.org}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="grid gap-4 sm:grid-cols-[220px_1fr] border-l-2 border-signal/40 pl-6"
          >
            <div>
              <p className="font-display text-lg text-text">{job.role}</p>
              <p className="text-sm text-signal">{job.org}</p>
              <p className="mt-1 font-mono text-xs text-text-faint">{job.period}</p>
            </div>
            <ul className="space-y-2">
              {job.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-sm text-text-dim">
                  <span className="text-signal mt-1.5 h-1 w-1 rounded-full bg-signal shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
