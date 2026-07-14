import { motion } from "framer-motion";
import { FiArrowDown, FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";
import { profile } from "../data/portfolio";
import ConsoleDemo from "./ConsoleDemo";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-line-soft pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div className="grid-texture absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[11px] text-text-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-detect" />
            open to Software Engineer / AI Engineer roles
          </span>

          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-text text-balance leading-[1.08]">
            {profile.name}
          </h1>

          <p className="mt-3 font-mono text-sm sm:text-base text-signal">
            {profile.roles.join("  ·  ")}
          </p>

          <p className="mt-6 max-w-lg text-text-dim leading-relaxed">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-md bg-signal px-5 py-2.5 font-mono text-[13px] font-medium text-ink hover:brightness-110 transition"
            >
              View projects
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 font-mono text-[13px] text-text hover:border-signal/50 hover:text-signal transition"
            >
              <FiDownload size={14} /> Resume
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-[42px] w-[42px] place-items-center rounded-md border border-line text-text-dim hover:text-signal hover:border-signal/50 transition"
            >
              <FiGithub size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-[42px] w-[42px] place-items-center rounded-md border border-line text-text-dim hover:text-signal hover:border-signal/50 transition"
            >
              <FiLinkedin size={16} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        >
          <ConsoleDemo />
          <p className="mt-3 text-center font-mono text-[11px] text-text-faint">
            live trace from the Agentic Database Copilot, below
          </p>
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        aria-label="Scroll to about section"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="relative mx-auto mt-16 hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-line text-text-faint hover:text-signal"
      >
        <FiArrowDown size={14} />
      </motion.button>
    </section>
  );
}
