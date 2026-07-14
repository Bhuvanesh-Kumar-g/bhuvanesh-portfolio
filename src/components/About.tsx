import { motion } from "framer-motion";
import { profile } from "../data/portfolio";
import { Section, SectionHeading } from "./ui";

const timeline = [
  { year: "2022", label: "Started B.E. in AI & ML" },
  { year: "2025", label: "Python Developer Intern, Empulse Global" },
  { year: "2025", label: "Published research paper, IJRPR" },
  { year: "2026", label: "Graduated · CGPA 8.57" },
];

export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="aspect-square w-full max-w-xs rounded-xl border border-line bg-panel overflow-hidden mx-auto lg:mx-0">
            <img
              src="/photo.jpg"
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="// about"
            title="I like turning ambiguous problems into working systems."
          />
          <div className="space-y-4 text-text-dim leading-relaxed max-w-xl">
            <p>
              I recently completed a {profile.degree} ({profile.cgpa} CGPA). Most of
              what I build sits at the intersection of machine learning, computer
              vision, SQL and generative AI — I like projects that have to survive
              contact with real, messy data.
            </p>
            <p>
              During my internship I worked on AI-powered database chatbots —
              turning natural language into SQL — using Python, SQL Server and
              LLMs in a production-shaped codebase, not a notebook demo.
            </p>
            <p>
              I'm currently looking for Software Engineer, AI Engineer and Python
              Developer roles where I can keep building things people actually use.
            </p>
          </div>

          <ol className="mt-10 space-y-5">
            {timeline.map((item, i) => (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-baseline gap-4 border-l border-line pl-4"
              >
                <span className="font-mono text-xs text-signal shrink-0 w-12">
                  {item.year}
                </span>
                <span className="text-text text-sm">{item.label}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}