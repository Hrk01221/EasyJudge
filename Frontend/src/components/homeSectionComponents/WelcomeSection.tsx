import HeroCards from "./HeroCards";
const stats = [
  { value: "1K+", label: "Problems" },
  { value: "200+", label: "Users" },
  { value: "150+", label: "Contests" },
];
const WelcomeSection = () => {
  return (
    <section className="container mx-auto px-6 lg:px-10 pt-30 lg:bg-linear-to-br from-logoright/10 to-transparent">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6 lg:gap-8 justify-center">
          {/* top blink part */}
          <span className="bg-logoright/20 px-4 lg:px-8 py-1 rounded-xl flex items-center gap-4 w-fit animate-fade-in">
            <span className="relative inline-flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-red-500 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_2px] shadow-logoright/60" />
            </span>
            <span className="text-red-500 font-mono font-bold text-sm tracking-widest">
              <span className="flex items-center gap-2">
                Solve <span className="text-red-300">·</span> Compete{" "}
                <span className="text-red-300">·</span> Climb
              </span>
            </span>
          </span>

          <div className="flex flex-col gap-1 animate-fade-in animation-delay-100">
            <h1 className="mt-6 text-4xl lg:text-5xl font-display font-bold tracking-tight leading-[1.1] text-gray-900">
              Think Bigger. Solve Smarter.
              <br />
              <span className="bg-linear-to-r text-3xl lg:text-5xl font-sans from-red-400 to-red-500 bg-clip-text text-transparent">
                Climb the ranks!
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-[12px] sm:text-base text-gray-500 leading-relaxed">
              Take on exciting algorithmic challenges, master new concepts, and
              push your competitive programming skills to the next level.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 animate-fade-in animation-delay-200">
            <button className="px-4 py-2 bg-red-500 text-white font-semibold rounded-md cursor-pointer hover:opacity-90">
              Explore Problems
            </button>
            <button className="px-4 py-2 border-2 border-logoleft rounded-md text-logoleft font-bold cursor-pointer hover:bg-logoleft hover:text-white transition-all duration-300 ease-in-out">
              Participate in contest
            </button>
          </div>

          <div className="flex justify-evenly lg:justify-start items-center lg:gap-20 gap-8 mt-2 animate-fade-in animation-delay-300">
            {stats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-6 sm:gap-10">
                {i > 0 && (
                  <span className="h-10 w-px bg-linear-to-b from-transparent via-gray-500 to-transparent" />
                )}
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
                    {s.value}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500">
                    {s.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* right: dark stacked cards (hidden on small phones) */}
        <div className="hidden lg:block pb-10 lg:pb-0 animate-fade-in animation-delay-400">
          <HeroCards />
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
