import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LuPlay, LuArrowRight, LuClock } from "react-icons/lu";

// put both files in /public
const VIDEO_SRC = "/easyjudge-intro.mp4";
const POSTER_SRC = "/easyjudge-intro-poster.jpg";

const IntroVideoSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    setPlaying(true);
    // play after React shows the native controls
    requestAnimationFrame(() => videoRef.current?.play());
  };

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-10 mt-20">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-red-400 animate-fade-in">Finally</span>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900 animate-fade-in animation-delay-100">
          What is EasyJudge? <span className="text-red-400">Take the tour.</span>
        </h2>
        <p className="mt-2 text-sm sm:text-base text-gray-600  animate-fade-in animation-delay-200">
          From your first line of code to the leaderboard, in one short video.
        </p>
      </div>

      <div className="mt-8 sm:mt-10 max-w-5xl mx-auto  animate-fade-in animation-delay-300">
        <div className="relative rounded-2xl border border-gray-200 bg-white p-2 sm:p-3 shadow-[0_24px_60px_-30px_rgba(16,24,40,0.35)]">
          <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-50">
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              poster={POSTER_SRC}
              preload="metadata"
              playsInline
              controls={playing}
              onEnded={() => setPlaying(false)}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* play overlay, hidden once the video starts */}
            {!playing && (
              <button
                type="button"
                onClick={play}
                aria-label="Play the EasyJudge intro video"
                className="group absolute inset-0 flex items-center justify-center bg-gray-900/0 hover:bg-gray-900/5 transition-colors cursor-pointer"
              >
                <span className="relative flex items-center justify-center">
                  <span className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-red-400/30 animate-ping [animation-duration:2.2s]" />
                  <span className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-400 text-white flex items-center justify-center shadow-[0_12px_30px_-8px_rgba(248,113,113,0.8)] transition-transform group-hover:scale-110">
                    <LuPlay size={28} className="ml-1" fill="currentColor" />
                  </span>
                </span>

                <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 flex items-center gap-1.5 rounded-full bg-white/90 border border-gray-200 px-3 py-1 text-xs font-medium text-gray-700">
                  <LuClock size={12} /> 0:33
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
          <Link
            to="/sign-up"
            className="group inline-flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 font-semibold text-white hover:bg-red-500 transition-colors"
          >
            Join EasyJudge
            <LuArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/contest"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-colors"
          >
            Participate in a Contest
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IntroVideoSection;
