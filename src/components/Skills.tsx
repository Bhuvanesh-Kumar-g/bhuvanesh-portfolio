import { motion } from "framer-motion";
import { skillCategories } from "../data/portfolio";
import { Section, SectionHeading, Eyebrow } from "./ui";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="// skills"
        title="Tools I reach for"
        lede="Grouped by where they show up in a project — from raw language to the systems that ship it."
      />

      <div className="grid gap-8 sm:grid-cols-2">
        {skillCategories.map((cat, ci) => (
          <motion.div
            key={cat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: ci * 0.06 }}
            className="rounded-xl border border-line bg-panel/60 p-6"
          >
            <div className="flex items-baseline justify-between mb-5">
              <h3 className="font-display text-lg text-text">{cat.label}</h3>
              <Eyebrow>{cat.eyebrow}</Eyebrow>
            </div>

            <ul className="space-y-4">
              {cat.skills.map((skill, si) => (
                <li key={skill.name}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm text-text-dim">{skill.name}</span>
                    <span className="font-mono text-xs text-text-faint">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-line-soft overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.7, delay: si * 0.05, ease: "easeOut" }}
                      className="h-full rounded-full bg-signal"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
