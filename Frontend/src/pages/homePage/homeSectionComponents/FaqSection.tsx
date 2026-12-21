import { useState } from "react";
import { Link } from "react-router-dom";
import { LuPlus, LuMinus, LuMessageCircle, LuPhone, LuMail, LuArrowRight } from "react-icons/lu";

type Category = "Getting started" | "Judging" | "Contests";

const FAQS: { q: string; a: string; cat: Category }[] = [
  {
    cat: "Getting started",
    q: "Is EasyJudge free?",
    a: "Yes. Solving problems, joining contests, duels and the compiler are all free. You only need an account to save your submissions and rating.",
  },
  {
    cat: "Getting started",
    q: "Which languages can I use?",
    a: "C++17, Python 3 and Java 17. Each submission runs with the time and memory limits shown on the problem page.",
  },
  {
    cat: "Judging",
    q: "How does judging work?",
    a: "Your code is compiled and run in an isolated sandbox against hidden test cases. You get a verdict for the first failing test (WA, TLE, MLE, RE) or Accepted if every test passes.",
  },
  {
    cat: "Judging",
    q: "Will the AI Companion give me the solution?",
    a: "No. It gives hints one step at a time, explains why a submission fails and checks whether your approach fits the time limit. You decide how much to reveal.",
  },
  {
    cat: "Contests",
    q: "How is my rating calculated?",
    a: "Your rating changes after each rated contest or rated duel, based on your rank compared with what was expected from the ratings of everyone taking part.",
  },
  {
    cat: "Contests",
    q: "What is a Duel?",
    a: "A 1v1 match on the same set of problems with the same clock. Each Accepted earns points, the first to solve a problem gets a bonus, and wrong attempts cost points.",
  },
  {
    cat: "Contests",
    q: "Can I practise past contests?",
    a: "Yes. Every finished round can be taken in virtual mode, with the original timer and a scoreboard that includes the real participants.",
  },
];

const FILTERS: ("All" | Category)[] = ["All", "Getting started", "Judging", "Contests"];

const CONTACT = {
  phone: "+88012345-67869",
  email: "support.easyjudge@gmail.com",
};

const FaqSection = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<string | null>(FAQS[0].q);

  const visible = filter === "All" ? FAQS : FAQS.filter((f) => f.cat === filter);

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-10 mt-20">
      {/* ---------- header row ---------- */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 animate-fade-in">FAQ</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 animate-fade-in animation-delay-100">
            Got questions? <span className="text-red-500">Here's the short version.</span>
          </h2>
        </div>

        {/* category filter */}
        <div className="flex gap-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden rounded-xl border border-gray-200 bg-gray-50 p-1 w-fit max-w-full animate-fade-in animation-delay-100">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                filter === f ? "bg-white text-gray-900 shadow-[0_1px_2px_rgba(16,24,40,0.08)]" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* ---------- questions: two columns on desktop ---------- */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-3 items-start animate-fade-in animation-delay-200">
        {visible.map((item) => {
          const isOpen = open === item.q;
          const num = String(FAQS.indexOf(item) + 1).padStart(2, "0");
          return (
            <div
              key={item.q}
              className={`rounded-2xl border bg-white transition-all duration-300 ${
                isOpen ? "border-gray-300 shadow-[0_10px_30px_-18px_rgba(16,24,40,0.3)]" : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${num}`}
                  id={`faq-q-${num}`}
                  onClick={() => setOpen(isOpen ? null : item.q)}
                  className="group w-full flex items-start gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <span
                    className={`mt-0.5 font-mono text-sm font-semibold tabular-nums transition-colors ${
                      isOpen ? "text-red-500" : "text-gray-400"
                    }`}
                  >
                    {num}
                  </span>
                  <span className="flex-1 text-[15px] sm:text-base font-semibold text-gray-900">{item.q}</span>
                  <span
                    className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                      isOpen ? "bg-red-500 text-white" : "bg-gray-100 text-gray-600 group-hover:bg-gray-200"
                    }`}
                  >
                    {isOpen ? <LuMinus size={14} /> : <LuPlus size={14} />}
                  </span>
                </button>
              </h3>

              <div
                id={`faq-a-${num}`}
                role="region"
                aria-labelledby={`faq-q-${num}`}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pl-14 pr-5 pb-5 text-sm sm:text-[15px] leading-relaxed text-gray-600">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ---------- contact strip ---------- */}
      <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 px-5 py-5 sm:px-6 flex flex-col md:flex-row md:items-center gap-5 md:gap-8 animate-fade-in animation-delay-300">
        <div className="flex items-center gap-3 md:flex-1 min-w-0">
          <div className="w-10 h-10 shrink-0 rounded-full bg-white border border-gray-200 text-red-500 flex items-center justify-center">
            <LuMessageCircle size={18} />
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-gray-900">Still stuck?</div>
            <div className="text-sm text-gray-600">A real person reads every message.</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm">
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex items-center gap-2 font-medium text-gray-700 hover:text-gray-900 min-w-0"
          >
            <LuMail className="shrink-0 text-gray-500" />
            <span className="truncate">{CONTACT.email}</span>
          </a>
          <a
            href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`}
            className="flex items-center gap-2 font-medium text-gray-700 hover:text-gray-900"
          >
            <LuPhone className="shrink-0 text-gray-500" />
            {CONTACT.phone}
          </a>
        </div>

        <Link
          to="/contact_us"
          className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-600 transition-colors"
        >
          Write to us
          <LuArrowRight className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
};

export default FaqSection;