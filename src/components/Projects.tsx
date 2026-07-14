import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects, type Project } from "../data/portfolio";
import { Section, SectionHeading, Badge, TraceBadges } from "./ui";

export default function Projects() {
  const tags = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.tag)))],
    []
  );
  const [filter, setFilter] = useState("All");

  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const visibleRest =
    filter === "All" ? rest : rest.filter((p) => p.tag === filter);

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="// projects"
        title="Featured work"
        lede="A mix of shipped systems and competition wins — filter by area."
      />

      {featured && <FeaturedCard project={featured} />}

      <div className="mt-12 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilter(tag)}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
              filter === tag
                ? "border-signal/50 text-signal bg-signal-soft"
                : "border-line text-text-dim hover:text-text"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleRest.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="rounded-xl border border-signal/30 bg-gradient-to-br from-panel to-panel-2 p-7 sm:p-9"
    >
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <Badge tone="signal">{project.badge}</Badge>
        <Badge>{project.tag}</Badge>
      </div>
      <h3 className="font-display text-2xl text-text mb-3">{project.title}</h3>
      <p className="text-text-dim leading-relaxed max-w-2xl mb-5">
        {project.description}
      </p>
      {project.trace && (
        <div className="mb-5">
          <TraceBadges trace={project.trace} activeIndex={project.trace.length - 1} />
        </div>
      )}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.stack.map((s) => (
          <Badge key={s} tone="data">
            {s}
          </Badge>
        ))}
      </div>
      <div className="flex gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 font-mono text-xs text-text hover:border-signal/50 hover:text-signal transition"
          >
            <FiGithub size={13} /> Source
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-signal px-4 py-2 font-mono text-xs text-ink hover:brightness-110 transition"
          >
            <FiExternalLink size={13} /> Live demo
          </a>
        )}
      </div>
    </motion.div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -3 }}
      className="rounded-xl border border-line bg-panel/60 p-6 flex flex-col hover:border-signal/30 transition-colors"
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        {project.badge && <Badge tone="signal">{project.badge}</Badge>}
        <Badge>{project.tag}</Badge>
      </div>
      <h3 className="font-display text-lg text-text mb-2">{project.title}</h3>
      <p className="text-sm text-text-dim leading-relaxed mb-4 flex-1">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="font-mono text-[10px] uppercase tracking-wide text-text-faint border border-line-soft rounded px-2 py-0.5"
          >
            {s}
          </span>
        ))}
      </div>
      <div className="flex gap-3 mt-auto">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-text-dim hover:text-signal transition"
          >
            <FiGithub size={13} /> Source
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-text-dim hover:text-signal transition"
          >
            <FiExternalLink size={13} /> Demo
          </a>
        )}
      </div>
    </motion.div>
  );
}
