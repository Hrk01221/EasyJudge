import {
  LuLink,
  LuSwords,
  LuTrophy,
  LuZap,
  LuArrowRight,
} from "react-icons/lu";

const FEATURES = [
  {
    icon: LuZap,
    title: "Real-time 1v1",
    desc: "Same problem, same clock. See every submission as it happens.",
    tone: "bg-amber-50 text-amber-600",
  },
  {
    icon: LuTrophy,
    title: "Rated or casual",
    desc: "Climb the duel ladder, or just practice with friends.",
    tone: "bg-red-50 text-red-500",
  },
  {
    icon: LuLink,
    title: "Invite with a link",
    desc: "Send a link and start the match as soon as they join.",
    tone: "bg-green-50 text-green-600",
  },
];
const DuelSection = () => {
  return (
    <div className="px-6 lg:px-10 mt-10 container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* left */}
        <div className="flex flex-col gap-12 animate-fade-in">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/25 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-500 w-fit">
            <LuSwords size={13} /> Duel
          </span>
          <div className="flex flex-col font-display text-3xl">
            <span className="font-bold">Challenge a friend.</span>
            <span className="text-red-500 font-bold">
              Same Problems, Same Clock!
            </span>
            <p className="mt-2 max-w-lg text-sm text-gray-500">
              Go head-to-head on one problem. First to get Accepted wins, and
              every wrong answer costs you time. Fast or Slow?
            </p>
          </div>
          <div className="space-y-5">
            {FEATURES.map(({ icon: Icon, title, desc, tone }) => (
              <div key={title} className="flex gap-4">
                <div
                  className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${tone}`}
                >
                  <Icon size={19} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{title}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="w-full lg:w-fit">
            <button className="bg-red-500 w-full px-4 py-2 font-mono rounded-lg text-white flex items-center gap-2 text-sm hover:opacity-90 cursor-pointer justify-center">
              <span>Start a Duel</span>
              <LuArrowRight />
            </button>
          </div>
        </div>
        {/* right */}
        <div className="hidden lg:block relative h-115 overflow-hidden rounded-2xl animate-fade-in animation-delay-100">
          <div className="absolute inset-x-6 top-8 rotate-2 rounded-xl border border-gray-200 bg-white shadow-[0_30px_60px_-20px_rgba(16,24,40,0.35)] overflow-hidden transition-transform duration-500 hover:rotate-0">
            {/* fake browser bar */}
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-gray-100 bg-gray-50">
              <span className="ml-3 text-[11px] text-gray-400">
                easyjudge.app/duel
              </span>
            </div>
            <img
              src="/Duel_page_full.png"
              alt="EasyJudge duel page"
              className="w-full h-auto block"
            />
          </div>

          {/* fade out the bottom so the cut-off looks intentional */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#FAFBFC] to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default DuelSection;
