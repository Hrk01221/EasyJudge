import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuBrain,
  LuLightbulb,
  LuBug,
  LuGauge,
  LuLock,
  LuSend,
  LuArrowRight,
  LuRotateCcw,
  LuPause,
  LuPlay,
} from "react-icons/lu";

/* ---------- demo content ---------- */

const QUESTION = "My Dijkstra gets TLE on test 9. Why?";

const HINTS = [
  { label: "Hint 1 · Nudge", text: "You run Dijkstra once per query. With q up to 10⁵, how many times does it run in total?" },
  { label: "Hint 2 · Key idea", text: "Every query starts from the same source. Could a single shortest-path run answer all of them?" },
  { label: "Hint 3 · Approach", text: "Run Dijkstra once before reading queries, store dist[], then answer each query in O(1)." },
];

const FEATURES = [
  { icon: LuLightbulb, title: "Step-by-step hints", desc: "From a gentle nudge to the key idea, you decide how much to reveal.", tone: "bg-amber-500/10 text-amber-400" },
  { icon: LuBug, title: "Explain my WA", desc: "Finds the edge cases and off-by-ones your code misses.", tone: "bg-red-500/10 text-red-400" },
  { icon: LuGauge, title: "Complexity check", desc: "Tells you if your approach will pass the time limit before you submit.", tone: "bg-green-500/10 text-green-400" },
];

const CHIPS = ["Explain my WA", "Check complexity", "Edge cases"];

const CHAR_MS = 35; // typing speed per character
const READ_MS = 2200; // pause to read each hint before the cursor clicks the next
const AUTO_REPLAY_MS = 5000; // pause after the last hint before looping

const MouseCursor = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
    <path d="M4 2l16 9.5-7 1.6-3.4 6.9L4 2z" fill="white" stroke="#0A0C10" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
const THINK_MS = 1200; // how long the "thinking" dots show

/* ---------- chat demo ---------- */

const ChatDemo = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [userShown, setUserShown] = useState(false);
  const [revealed, setRevealed] = useState(0); // hints fully or partly shown
  const [thinking, setThinking] = useState(false);
  const [chars, setChars] = useState(0); // chars typed of the newest hint
  const [run, setRun] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const lockRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [cursor, setCursor] = useState({ x: 0, y: 0, show: false, press: false });
  const [paused, setPaused] = useState(false);

  const typingIdx = revealed - 1;
  const typing = typingIdx >= 0 && chars < HINTS[typingIdx].text.length;

  // start only when scrolled into view
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // opening sequence: question → thinking (the thinking effect then reveals hint 1)
  useEffect(() => {
    if (!started || paused || revealed > 0 || thinking) return;
    const t1 = setTimeout(() => setUserShown(true), userShown ? 0 : 400);
    const t2 = setTimeout(() => setThinking(true), userShown ? 600 : 1200);
    return () => [t1, t2].forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, run, paused, revealed, thinking]);

  // "thinking" dots, then reveal the next hint
  useEffect(() => {
    if (!thinking || paused) return;
    const id = setTimeout(() => {
      setThinking(false);
      setChars(0);
      setRevealed((r) => r + 1);
    }, THINK_MS);
    return () => clearTimeout(id);
  }, [thinking, paused]);

  // typewriter for the newest hint
  useEffect(() => {
    if (!typing || paused) return;
    const id = setTimeout(() => setChars((c) => c + 1), CHAR_MS);
    return () => clearTimeout(id);
  }, [typing, chars, paused]);

  const revealNext = () => {
    if (typing || thinking || revealed >= HINTS.length) return;
    setThinking(true);
  };

  const replay = () => {
    setUserShown(false);
    setRevealed(0);
    setThinking(false);
    setChars(0);
    setRun((r) => r + 1);
  };

  const done = revealed === HINTS.length && !typing;

  // fake cursor glides to the next "Reveal" and clicks it
  useEffect(() => {
    if (!started || paused || typing || thinking || revealed === 0 || revealed >= HINTS.length) return;
    const btn = lockRefs.current[revealed];
    const card = cardRef.current;
    if (!btn || !card) return;

    const c = card.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    const target = { x: b.right - c.left - 40, y: b.top - c.top + b.height / 2 - 4 };

    const timers = [
      // READ_MS: time to read the hint before the cursor shows up
      setTimeout(() => setCursor({ x: c.width * 0.45, y: c.height - 60, show: true, press: false }), READ_MS),
      setTimeout(() => setCursor((s) => ({ ...s, ...target })), READ_MS + 150),
      setTimeout(() => setCursor((s) => ({ ...s, press: true })), READ_MS + 1150),
      setTimeout(() => {
        setCursor((s) => ({ ...s, press: false }));
        revealNext();
      }, READ_MS + 1400),
    ];
    return () => {
      timers.forEach(clearTimeout);
      setCursor((s) => ({ ...s, show: false, press: false }));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, paused, typing, thinking, revealed]);

  // loop the demo
  useEffect(() => {
    if (!done || paused) return;
    const t = setTimeout(replay, AUTO_REPLAY_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, paused]);

  return (
    <div ref={rootRef} className="relative">
      <div ref={cardRef} className="relative rounded-2xl bg-[#161B22] border border-white/10 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden">
        {/* fake mouse pointer */}
        <div
          className={`absolute z-20 pointer-events-none transition-[left,top,opacity] ease-in-out ${
            cursor.show ? "opacity-100" : "opacity-0"
          }`}
          style={{ left: cursor.x, top: cursor.y, transitionDuration: "850ms, 850ms, 250ms" }}
        >
          {cursor.press && <span className="absolute -left-2 -top-2 w-7 h-7 rounded-full bg-white/40 animate-ping" />}
          <div className={`transition-transform duration-150 ${cursor.press ? "scale-75" : "scale-100"}`}>
            <MouseCursor />
          </div>
        </div>

        {/* header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-red-500/15 text-red-400 flex items-center justify-center">
              <LuBrain size={17} />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-100">AI Companion</div>
              <div className="text-[11px] text-gray-500 font-mono">EJ-207 · Shortest Path Queries</div>
            </div>
          </div>
          <div className="flex items-center gap-2 ">
            <span className="hidden md:flex text-[11px] font-medium bg-green-500/15 text-green-400 px-2 py-0.5 rounded-full">Spoiler-free</span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play demo" : "Pause demo"}
              title={paused ? "Play demo" : "Pause demo"}
              className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                paused
                  ? "border-red-400/50 bg-red-500/15 text-red-400"
                  : "border-white/10 text-gray-400 hover:text-white hover:border-white/25"
              }`}
            >
              {paused ? <LuPlay size={13} className="ml-0.5" /> : <LuPause size={13} />}
            </button>
          </div>
        </div>

        {/* messages */}
        <div className="p-4 space-y-3 min-h-[330px] text-sm">
          {userShown && (
            <div className="flex justify-end animate-[ai-in_.35s_ease-out]">
              <div className="max-w-[80%] bg-red-500 text-white px-3.5 py-2 rounded-2xl rounded-br-sm">{QUESTION}</div>
            </div>
          )}

          {HINTS.map((h, i) => {
            if (i < revealed) {
              const isTyping = i === typingIdx && typing;
              const text = i === typingIdx ? h.text.slice(0, chars) : h.text;
              return (
                <div key={h.label} className="flex animate-[ai-in_.35s_ease-out]">
                  <div className="max-w-[88%] bg-white/5 border border-white/10 px-3.5 py-2.5 rounded-2xl rounded-bl-sm leading-relaxed text-gray-200">
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-amber-400 mb-1">
                      <LuLightbulb size={12} /> {h.label}
                    </div>
                    {text}
                    {isTyping && <span className="inline-block w-[2px] h-3.5 -mb-0.5 ml-0.5 bg-gray-300 animate-pulse" />}
                  </div>
                </div>
              );
            }
            if (!userShown || (i === revealed && thinking)) return null;
            const next = i === revealed;
            return (
              <button
                key={h.label}
                ref={(el) => {
                  lockRefs.current[i] = el;
                }}
                type="button"
                onClick={() => {
                  setPaused(false);
                  revealNext();
                }}
                disabled={!next || typing || revealed === 0}
                className={`w-full max-w-[88%] flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border border-dashed text-left transition-all ${
                  next && cursor.press ? "scale-[0.98] bg-red-500/10" : ""
                } ${
                  next && !typing && revealed > 0
                    ? "border-red-400/50 text-gray-300 hover:bg-red-500/10 cursor-pointer"
                    : "border-white/10 text-gray-500 cursor-default"
                }`}
              >
                <LuLock size={14} />
                <span>{h.label}</span>
                {next && !typing && revealed > 0 && (
                  <span className="ml-auto text-xs font-semibold text-red-400 animate-pulse">Reveal</span>
                )}
              </button>
            );
          })}

          {thinking && (
            <div className="flex animate-[ai-in_.25s_ease-out]">
              <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1">
                {[0, 150, 300].map((d) => (
                  <span
                    key={d}
                    className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce"
                    style={{ animationDelay: `${d}ms` }}
                  />
                ))}
              </div>
            </div>
          )}

          {done && (
            <button
              type="button"
              onClick={() => {
                setPaused(false);
                replay();
              }}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-400 cursor-pointer animate-[ai-in_.35s_ease-out]"
            >
              <LuRotateCcw size={12} /> Replay demo
            </button>
          )}
        </div>

        {/* quick actions + input */}
        <div className="px-4 pb-4 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {CHIPS.map((c) => (
              <span key={c} className="text-[11px] border border-white/10 text-gray-400 px-2.5 py-1 rounded-full hover:border-red-400/50 hover:text-red-400 transition-colors cursor-default">
                {c}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 border border-white/10 bg-[#0F1117] rounded-xl px-3 py-2.5 text-sm text-gray-500">
            Ask about this problem…
            <LuSend size={16} className="ml-auto text-red-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- section ---------- */

const AiCompanionSection = () => {
  return (
    <section className="bg-[#0A0C10] py-16 lg:py-20 mt-10 lg:mt-30">
      <div className="relative container mx-auto px-6 lg:px-10">
      <style>{`@keyframes ai-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* chat: right on desktop, below text on mobile */}
        <div className="order-2 animate-fade-in animate-delay-100">
          <ChatDemo />
        </div>

        {/* text */}
        <div className="order-1 animate-fade-in">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/25 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400">
            <LuBrain size={13} /> AI Companion
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Stuck? Get a hint,
            <br />
            <span className="text-red-400">not the answer.</span>
          </h2>
          <p className="mt-4 text-gray-400 leading-relaxed max-w-lg">
            Hints unlock one step at a time, so you still earn the AC yourself. Ask why your code fails,
            whether it's fast enough, or which edge case you missed.
          </p>

          <div className="mt-8 space-y-5">
            {FEATURES.map(({ icon: Icon, title, desc, tone }) => (
              <div key={title} className="flex gap-4">
                <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${tone}`}>
                  <Icon size={19} />
                </div>
                <div>
                  <div className="font-semibold text-gray-100">{title}</div>
                  <div className="text-sm text-gray-400 mt-0.5">{desc}</div>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/ai"
            className="group mt-9 inline-flex items-center gap-2 rounded-md bg-red-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-400 transition-colors shadow-[0_8px_30px_-8px_rgba(239,68,68,0.7)]"
          >
            Try AI Companion
            <LuArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
      </div>
    </section>
  );
};

export default AiCompanionSection;