import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { LuKeyboard, LuGauge, LuLink, LuArrowRight, LuPlay } from "react-icons/lu";

/* ---------- demo snippets (same program in each language) ---------- */

type Lang = "cpp" | "py" | "java";

const LANGS: { id: Lang; label: string; file: string }[] = [
  { id: "cpp", label: "C++17", file: "main.cpp" },
  { id: "py", label: "Python 3", file: "main.py" },
  { id: "java", label: "Java 17", file: "Main.java" },
];

// light, muted syntax colours
const K = ({ children }: { children: ReactNode }) => <span className="text-blue-700">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="text-amber-700">{children}</span>;
const P = ({ children }: { children: ReactNode }) => <span className="text-pink-700">{children}</span>;

const CODE: Record<Lang, ReactNode[]> = {
  cpp: [
    <><P>#include</P> <S>&lt;bits/stdc++.h&gt;</S></>,
    <><K>using namespace</K> std;</>,
    <></>,
    <><K>int</K> main() {"{"}</>,
    <>{"  "}<K>int</K> a, b;</>,
    <>{"  "}cin &gt;&gt; a &gt;&gt; b;</>,
    <>{"  "}cout &lt;&lt; a + b &lt;&lt; <S>"\n"</S>;</>,
    <>{"}"}</>,
  ],
  py: [
    <>a, b = <K>map</K>(<K>int</K>, <K>input</K>().split())</>,
    <><K>print</K>(a + b)</>,
  ],
  java: [
    <><P>import</P> java.util.*;</>,
    <></>,
    <><K>public class</K> Main {"{"}</>,
    <>{"  "}<K>public static void</K> main(String[] args) {"{"}</>,
    <>{"    "}Scanner sc = <K>new</K> Scanner(System.in);</>,
    <>{"    "}<K>int</K> a = sc.nextInt(), b = sc.nextInt();</>,
    <>{"    "}System.out.println(a + b);</>,
    <>{"  }"}</>,
    <>{"}"}</>,
  ],
};

const STATS: Record<Lang, string> = { cpp: "12 ms · 3.1 MB", py: "38 ms · 9.4 MB", java: "96 ms · 32 MB" };

const FEATURES = [
  { icon: LuKeyboard, title: "Custom input", desc: "Paste your own test cases" },
  { icon: LuGauge, title: "Time and memory", desc: "Same limits as the judge" },
  { icon: LuLink, title: "Share with a link", desc: "Send code and output to a friend" },
];

/* ---------- section ---------- */

const CompilerSection = () => {
  const [lang, setLang] = useState<Lang>("cpp");
  const active = LANGS.find((l) => l.id === lang)!;

  return (
    <section className="mt-20 bg-[#0A0C10] py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-14 items-center">
        {/* text */}
        <div className="min-w-0">
          <span className="text-xs font-semibold uppercase tracking-widest text-red-500">Compiler</span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white leading-tight">
            Run code instantly.
            <br />
            <span className="text-red-400">No setup, no sign-up.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-400 max-w-md">
            Test an idea, check an edge case or share a snippet, right in your browser.
          </p>

          <div className="mt-7 space-y-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-3 items-center">
                <Icon size={18} className="mt-0.5 shrink-0 text-red-400" />
                <div>
                  <div className="text-sm font-semibold text-gray-100">{title}</div>
                  <div className="text-sm text-gray-400">{desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* language chips: switch the sample in the editor */}
          <div className="mt-7 flex flex-wrap gap-2">
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLang(l.id)}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors cursor-pointer ${
                  lang === l.id
                    ? "border-white text-white"
                    : "border-white/15 text-gray-400 hover:border-white/30 hover:text-gray-200"
                }`}
              >
                {lang === l.id && <span className="w-1.5 h-1.5 rounded-full bg-red-500" />}
                {l.label}
              </button>
            ))}
          </div>

          <Link
            to="/compiler"
            className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-600 transition-colors"
          >
            Open compiler
            <LuArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* editor mockup */}
        <div className="min-w-0 rounded-xl border border-white/10 bg-white overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1">
          {/* toolbar */}
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-gray-50 border-b border-gray-100">
            <div className="flex gap-1 text-xs font-mono min-w-0">
              <span className="rounded-md border border-gray-200 bg-white px-2.5 py-1 text-gray-900">{active.file}</span>
              <span className="hidden sm:inline px-2.5 py-1 text-gray-400">input.txt</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline text-[11px] text-gray-500">{active.label}</span>
              <Link
                to="/compiler"
                className="flex items-center gap-1.5 rounded-md bg-black px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition-colors"
              >
                <LuPlay size={11} /> Run
              </Link>
            </div>
          </div>

          {/* code */}
          <pre className="py-4 overflow-x-auto text-[12px] sm:text-[13px] lg:text-sm leading-6 lg:leading-7 font-mono text-gray-800 min-h-[260px] lg:min-h-[320px]">
            {CODE[lang].map((line, i) => (
              <div key={`${lang}-${i}`} className="flex">
                <span className="w-9 shrink-0 select-none pr-3 text-right text-gray-300">{i + 1}</span>
                <span className="whitespace-pre pr-4">{line}</span>
              </div>
            ))}
          </pre>

          {/* input / output */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-gray-100 text-xs">
            <div className="px-4 py-3 border-b sm:border-b-0 sm:border-r border-gray-100">
              <div className="text-[11px] text-gray-400 mb-1">Input</div>
              <div className="font-mono text-gray-800">3 4</div>
            </div>
            <div className="px-4 py-3">
              <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
                <span>Output</span>
                <span className="flex items-center gap-1.5 text-green-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  {STATS[lang]}
                </span>
              </div>
              <div className="font-mono text-gray-800">7</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompilerSection;