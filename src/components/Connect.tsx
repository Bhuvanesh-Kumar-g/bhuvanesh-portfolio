import { useState } from "react";
import type { SyntheticEvent } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiSend } from "react-icons/fi";
import { profile } from "../data/portfolio";
import { Section, SectionHeading } from "./ui";

export default function Connect() {
  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="// connect"
        title="GitHub, resume & contact"
        lede="Everything you need to look closer, or reach out directly."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <GithubCard />
        <ResumeCard />
      </div>

      <div className="mt-6">
        <ContactCard />
      </div>
    </Section>
  );
}

function hideOnError(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

function GithubCard() {
  const u = profile.githubUsername;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-line bg-panel/60 p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display text-lg text-text flex items-center gap-2">
          <FiGithub size={17} /> GitHub
        </h3>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs text-signal hover:underline"
        >
          @{u}
        </a>
      </div>
      <div className="space-y-3">
        <img
          loading="lazy"
          onError={hideOnError}
          className="w-full rounded-lg border border-line-soft"
          src={`https://github-readme-stats.vercel.app/api?username=${u}&show_icons=true&theme=transparent&hide_border=true&title_color=f2a93b&icon_color=4fd1c5&text_color=8a97a3`}
          alt="GitHub stats"
        />
        <img
          loading="lazy"
          onError={hideOnError}
          className="w-full rounded-lg border border-line-soft"
          src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${u}&layout=compact&theme=transparent&hide_border=true&title_color=f2a93b&text_color=8a97a3`}
          alt="Top languages"
        />
      </div>
      <p className="mt-3 font-mono text-[11px] text-text-faint">
        stats update live from GitHub — nothing to configure
      </p>
    </motion.div>
  );
}

function ResumeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: 0.08 }}
      className="rounded-xl border border-line bg-panel/60 p-6 flex flex-col"
    >
      <h3 className="font-display text-lg text-text mb-5">Resume</h3>
      <div className="flex-1 rounded-lg border border-dashed border-line-soft grid place-items-center py-10 mb-5">
        <iframe
          src={profile.resumeUrl}
          title="Resume preview"
          className="w-full h-72 rounded-lg hidden sm:block"
        />
        <p className="sm:hidden text-center text-sm text-text-dim px-6">
          Preview available on desktop — download below.
        </p>
      </div>
      <a
        href={profile.resumeUrl}
        download
        className="inline-flex items-center justify-center gap-2 rounded-md bg-signal px-5 py-2.5 font-mono text-[13px] font-medium text-ink hover:brightness-110 transition"
      >
        <FiDownload size={14} /> Download resume
      </a>
      <p className="mt-3 font-mono text-[11px] text-text-faint">
        add resume.pdf to /public to make this live
      </p>
    </motion.div>
  );
}

function ContactCard() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: 0.12 }}
      className="rounded-xl border border-line bg-panel/60 p-6 sm:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h3 className="font-display text-lg text-text mb-3">Get in touch</h3>
          <p className="text-sm text-text-dim leading-relaxed mb-6">
            Open to opportunities, collaborations, or just a chat about agentic
            AI. The form opens your email client — or reach out directly.
          </p>
          <div className="space-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2.5 font-mono text-xs text-text-dim hover:text-signal transition"
            >
              <FiMail size={14} /> {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 font-mono text-xs text-text-dim hover:text-signal transition"
            >
              <FiLinkedin size={14} /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 font-mono text-xs text-text-dim hover:text-signal transition"
            >
              <FiGithub size={14} /> GitHub
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            required
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-md border border-line bg-ink-soft px-4 py-2.5 text-sm text-text placeholder:text-text-faint focus:border-signal/50 outline-none transition"
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-md border border-line bg-ink-soft px-4 py-2.5 text-sm text-text placeholder:text-text-faint focus:border-signal/50 outline-none transition"
          />
          <textarea
            required
            rows={3}
            placeholder="Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full rounded-md border border-line bg-ink-soft px-4 py-2.5 text-sm text-text placeholder:text-text-faint focus:border-signal/50 outline-none transition resize-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-md bg-signal px-5 py-2.5 font-mono text-[13px] font-medium text-ink hover:brightness-110 transition"
          >
            <FiSend size={13} /> {sent ? "Opened email client" : "Send message"}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
