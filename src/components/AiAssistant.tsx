import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMessageSquare, FiX, FiSend } from "react-icons/fi";
import { assistantFacts, assistantFallback } from "../data/portfolio";

type Message = { role: "user" | "bot"; text: string };

const suggestions = [
  "Tell me about Bhuvanesh",
  "Explain the Database Copilot",
  "What's Drishti?",
];

function answer(question: string): string {
  const q = question.toLowerCase();
  let best: { answer: string; score: number } | null = null;

  for (const fact of assistantFacts) {
    const matched = fact.keywords.filter((k) => q.includes(k));
    if (matched.length === 0) continue;
    // Score by total matched characters so specific topic words (e.g. "drishti")
    // outrank generic ones (e.g. "about") when both appear in the question.
    const score = matched.reduce((sum, k) => sum + k.length, 0);
    if (!best || score > best.score) {
      best = { answer: fact.answer, score };
    }
  }

  return best ? best.answer : assistantFallback;
}

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hi! I'm a small rule-based assistant trained on Bhuvanesh's resume. Ask me about a project, the internship, or the research paper.",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const ask = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: answer(text) }]);
    }, 380);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AI assistant"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-5 right-5 z-40 grid h-[52px] w-[52px] place-items-center rounded-full bg-signal text-ink shadow-lg shadow-black/30"
      >
        {open ? <FiX size={20} /> : <FiMessageSquare size={20} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-5 z-40 flex h-[440px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-xl border border-line bg-panel shadow-2xl shadow-black/50"
          >
            <div className="border-b border-line-soft px-4 py-3">
              <p className="font-mono text-xs text-signal">// ask about bhuvanesh</p>
              <p className="font-mono text-[10px] text-text-faint mt-0.5">
                local, rule-based — no data leaves this page
              </p>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-lg px-3 py-2 text-[13px] leading-relaxed ${
                    m.role === "bot"
                      ? "bg-ink-soft text-text-dim"
                      : "ml-auto bg-signal-soft text-text border border-signal/30"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {messages.length < 3 && (
              <div className="flex flex-wrap gap-1.5 px-4 pb-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => ask(s)}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-text-dim hover:text-signal hover:border-signal/40 transition"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 border-t border-line-soft p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 rounded-md border border-line bg-ink-soft px-3 py-2 text-sm text-text placeholder:text-text-faint outline-none focus:border-signal/50 transition"
              />
              <button
                type="submit"
                aria-label="Send"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-signal text-ink"
              >
                <FiSend size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// This assistant is intentionally rule-based (see `answer()` above) so the
// portfolio works the moment it's deployed, with no API key to manage.
// To upgrade it to a real LLM later: send `question` to your own small
// backend (e.g. a Vercel/Netlify serverless function) that calls the
// Anthropic API with your resume as context, and swap the `answer()` call
// in `ask()` above for that request. Do not call the Anthropic API directly
// from the browser — that would expose your API key to every visitor.
