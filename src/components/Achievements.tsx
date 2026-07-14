import { motion } from "framer-motion";
import { FiAward, FiFileText, FiBookOpen, FiBriefcase } from "react-icons/fi";
import { achievements } from "../data/portfolio";
import { Section, SectionHeading } from "./ui";

const icons: Record<string, React.ReactNode> = {
  trophy: <FiAward size={20} />,
  paper: <FiFileText size={20} />,
  grad: <FiBookOpen size={20} />,
  briefcase: <FiBriefcase size={20} />,
};

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading eyebrow="// achievements" title="A few milestones" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-line bg-panel/60 p-6 text-center"
          >
            <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full border border-signal/30 bg-signal-soft text-signal">
              {icons[a.icon]}
            </div>
            <p className="font-display text-lg text-text">{a.label}</p>
            <p className="mt-1 text-xs text-text-dim">{a.detail}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
