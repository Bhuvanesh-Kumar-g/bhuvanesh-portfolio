import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { consoleDemo } from "../data/portfolio";
import { TraceBadges } from "./ui";

type Stage = "typing" | "trace" | "sql" | "result" | "insight" | "hold" | "reset";

const STEP_MS = 620;

export default function ConsoleDemo() {
  const [stage, setStage] = useState<Stage>("typing");
  const [typed, setTyped] = useState("");
  const [traceIndex, setTraceIndex] = useState(-1);
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const clearAll = () => timeouts.current.forEach(clearTimeout);
    const after = (ms: number, fn: () => void) => {
      const t = setTimeout(fn, ms);
      timeouts.current.push(t);
      return t;
    };

    function runTyping() {
      setTyped("");
      setStage("typing");
      const text = consoleDemo.query;
      let i = 0;
      const type = () => {
        i += 1;
        setTyped(text.slice(0, i));
        if (i < text.length) {
          after(28, type);
        } else {
          after(500, runTrace);
        }
      };
      type();
    }

    function runTrace() {
      setStage("trace");
      setTraceIndex(-1);
      let i = 0;
      const step = () => {
        setTraceIndex(i);
        i += 1;
        if (i < consoleDemo.trace.length) {
          after(STEP_MS, step);
        } else {
          after(400, () => setStage("sql"));
          after(400 + STEP_MS * 2.4, () => setStage("result"));
          after(400 + STEP_MS * 4.4, () => setStage("insight"));
          after(400 + STEP_MS * 4.4 + 2600, () => setStage("hold"));
          after(400 + STEP_MS * 4.4 + 4200, runTyping);
        }
      };
      step();
    }

    runTyping();
    return clearAll;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showSql = stage === "sql" || stage === "result" || stage === "insight" || stage === "hold";
  const showResult = stage === "result" || stage === "insight" || stage === "hold";
  const showInsight = stage === "insight" || stage === "hold";

  return (
    <div className="w-full rounded-xl border border-line bg-panel/80 shadow-2xl shadow-black/40 backdrop-blur-sm overflow-hidden">
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-line-soft px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#5c6975]/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#5c6975]/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#5c6975]/50" />
        <span className="ml-2 font-mono text-[11px] text-text-faint">
          agentic-data-analyst — live trace
        </span>
      </div>

      <div className="p-5 font-mono text-[13px] leading-relaxed min-h-[290px] flex flex-col gap-4">
        {/* prompt line */}
        <div className="flex gap-2">
          <span className="text-signal shrink-0">$</span>
          <span className="text-text">
            {typed}
            <span className="inline-block w-[6px] h-[14px] bg-signal align-middle ml-0.5 animate-blink" />
          </span>
        </div>

        {/* trace badges */}
        {stage !== "typing" && (
          <TraceBadges trace={consoleDemo.trace} activeIndex={traceIndex} />
        )}

        {/* sql block */}
        <AnimatePresence>
          {showSql && (
            <motion.pre
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-md border border-line-soft bg-ink-soft px-3 py-2.5 text-[12px] text-data whitespace-pre-wrap overflow-hidden"
            >
{consoleDemo.sql}
            </motion.pre>
          )}
        </AnimatePresence>

        {/* result table */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-md border border-line-soft overflow-hidden"
            >
              {consoleDemo.result.map((row, i) => (
                <div
                  key={row.name}
                  className={`flex items-center justify-between px-3 py-1.5 text-[12px] ${
                    i % 2 === 0 ? "bg-panel-2/50" : ""
                  }`}
                >
                  <span className="text-text-dim">{row.name}</span>
                  <span className="text-text">{row.revenue}</span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* insight line */}
        <AnimatePresence>
          {showInsight && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-2 text-detect text-[12px]"
            >
              <span>&gt;</span>
              <span>{consoleDemo.insight}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
