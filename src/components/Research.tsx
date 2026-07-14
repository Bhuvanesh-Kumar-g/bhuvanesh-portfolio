import { motion } from "framer-motion";
import { FiFileText } from "react-icons/fi";
import { research } from "../data/portfolio";
import { Section, SectionHeading, Badge } from "./ui";

export default function Research() {
  return (
    <Section id="research">
      <SectionHeading eyebrow="// research" title="Published work" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="rounded-xl border border-line bg-panel/60 p-7 sm:p-9 flex flex-col sm:flex-row gap-6"
      >
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-lg border border-signal/30 bg-signal-soft text-signal">
          <FiFileText size={22} />
        </div>
        <div>
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge tone="signal">{research.venue} · {research.year}</Badge>
          </div>
          <h3 className="font-display text-xl text-text mb-3 leading-snug">
            {research.title}
          </h3>
          <p className="text-text-dim leading-relaxed max-w-2xl">
            {research.summary}
          </p>
        </div>
      </motion.div>
    </Section>
  );
}
