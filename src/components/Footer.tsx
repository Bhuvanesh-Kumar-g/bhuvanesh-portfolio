import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-line-soft py-10">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-text-faint">
          <span className="text-signal">~/</span>
          {profile.name.toLowerCase().replace(/\s+/g, "-")} · built with React &amp; Tailwind
        </p>
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-text-dim hover:text-signal transition"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-text-dim hover:text-signal transition"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-text-dim hover:text-signal transition"
          >
            <FiMail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
