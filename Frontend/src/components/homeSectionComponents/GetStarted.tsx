import { Link } from "react-router-dom";
import type { IconType } from "react-icons";
import { LuSprout, LuZap, LuFlame, LuArrowRight, LuCircleCheck, LuCode } from "react-icons/lu";
import { FaGithub } from "react-icons/fa";

interface Level {
  icon: IconType;
  title: string;
  desc: string;
  range: string;
  meta: string;
  cta: string;
  url: string;
  tone: { chip: string; icon: string };
  featured?: boolean;
}

const levels: Level[] = [
  {
    icon: LuSprout,
    title: "New to CP",
    desc: "Loops, arrays, math and simple logic. Build a solid foundation.",
    range: "800 – 1200",
    meta: "Beginner set",
    cta: "Start basics",
    url: "/problemset?rating=800-1200",
    tone: { chip: "bg-green-50 text-green-700", icon: "bg-green-50 text-green-600" },
  },
  {
    icon: LuZap,
    title: "Some experience",
    desc: "Greedy, binary search, prefix sums and your first DP problems.",
    range: "1200 – 1600",
    meta: "Intermediate set",
    cta: "Level up",
    url: "/problemset?rating=1200-1600",
    tone: { chip: "bg-amber-50 text-amber-700", icon: "bg-amber-50 text-amber-600" },
    featured: true,
  },
  {
    icon: LuFlame,
    title: "Contest ready",
    desc: "Graphs, advanced DP and rated rounds against other coders.",
    range: "1600+",
    meta: "Weekly contests",
    cta: "Join a contest",
    url: "/contest",
    tone: { chip: "bg-red-50 text-red-600", icon: "bg-red-50 text-red-500" },
  },
];

const GetStarted = () => {
  return (
    <section className="container mx-auto px-6 lg:px-10 mt-10 lg:mt-30">
      <div className="w-full text-center font-sans flex flex-col gap-2 animate-fade-in">
        <span className="text-xs font-semibold uppercase tracking-widest text-red-500">Get started</span>
        <span className="text-2xl sm:text-3xl font-bold text-gray-900">Where are you on your journey?</span>
        <span className="text-sm sm:text-base text-gray-500">
          Choose your level and start your competitive programming journey.
        </span>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 lg:gap-8 max-w-5xl mx-auto animate-fade-in animation-delay-100">
        {levels.map(({ icon: Icon, title, desc, range, meta, cta, url, tone, featured }) => (
          <Link
            key={title}
            to={url}
            className={`group relative flex flex-col rounded-2xl bg-white p-6 transition-all duration-300 hover:-translate-y-1 ${
              featured
                ? "border-2 border-red-500 shadow-[0_20px_40px_-20px_rgba(239,68,68,0.45)]"
                : "border border-gray-200 shadow-[0_1px_2px_rgba(16,24,40,0.04)] hover:shadow-[0_16px_32px_-16px_rgba(16,24,40,0.2)] hover:border-gray-300"
            }`}
          >
            {featured && (
              <span className="absolute -top-3 left-6 rounded-full bg-red-500 px-3 py-0.5 text-[11px] font-semibold text-white">
                Recommended
              </span>
            )}

            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${tone.icon}`}>
              <Icon size={22} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-gray-900">{title}</h3>
            <p className="mt-1.5 text-sm text-gray-500 leading-relaxed">{desc}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tone.chip}`}>Rating {range}</span>
              <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600">{meta}</span>
            </div>

            <div className="mt-auto pt-6">
              <span
                className={`flex items-center justify-between rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  featured
                    ? "bg-red-500 text-white group-hover:bg-red-600"
                    : "bg-gray-50 text-gray-700 group-hover:bg-red-50 group-hover:text-red-600"
                }`}
              >
                {cta}
                <LuArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-gray-500 animate-fade-in animation-delay-200">
        <span className="flex items-center gap-1.5">
          <LuCircleCheck className="text-green-500" /> Free forever
        </span>
        <span className="flex items-center gap-1.5">
          <LuCode /> C++ · Python · Java
        </span>
        <span className="flex items-center gap-1.5">
          <FaGithub /> Sign up with Google or GitHub
        </span>
      </div>
    </section>
  );
};

export default GetStarted;
