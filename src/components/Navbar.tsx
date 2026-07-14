import { useState } from "react";
import { FiMenu, FiX, FiMoon, FiSun } from "react-icons/fi";
import { nav, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useScroll";
import { useTheme } from "../hooks/useTheme";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(nav.map((n) => n.id));
  const { theme, toggle } = useTheme();

  const handleClick = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-line-soft bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          onClick={() => handleClick("hero")}
          className="font-mono text-sm text-text hover:text-signal transition-colors"
          aria-label="Scroll to top"
        >
          <span className="text-signal">~/</span>
          {profile.name.split(" ")[0].toLowerCase()}
        </button>

        <ul className="hidden md:flex items-center gap-1 font-mono text-[13px]">
          {nav.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleClick(item.id)}
                className={`px-3 py-2 rounded-md transition-colors ${
                  active === item.id
                    ? "text-signal"
                    : "text-text-dim hover:text-text"
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle color theme"
            className="grid h-9 w-9 place-items-center rounded-md border border-line text-text-dim hover:text-signal hover:border-signal/40 transition-colors"
          >
            {theme === "dark" ? <FiSun size={15} /> : <FiMoon size={15} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-md border border-line text-text-dim md:hidden"
          >
            {open ? <FiX size={16} /> : <FiMenu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="md:hidden border-t border-line-soft bg-ink px-6 py-3 font-mono text-sm">
          {nav.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleClick(item.id)}
                className={`block w-full py-2.5 text-left ${
                  active === item.id ? "text-signal" : "text-text-dim"
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
