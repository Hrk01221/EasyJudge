import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LuArrowUp, LuBrain } from "react-icons/lu";

// pages where the floating buttons would get in the way
const HIDDEN_ON = ["/ai", "/compiler"];

const FloatingActions = () => {
  const { pathname } = useLocation();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* back to top — appears after scrolling */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`w-10 h-10 mr-1 rounded-full bg-white border border-gray-200 text-gray-600 shadow-md
          flex items-center justify-center cursor-pointer hover:text-red-500 hover:border-red-500
          transition-all duration-300
          ${showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}
      >
        <LuArrowUp size={18} />
      </button>

      {/* AI companion — pill expands to show the label on hover */}
      <Link
        to="/ai"
        aria-label="Ask AI Companion"
        className="group relative flex items-center h-12 rounded-full bg-red-500 text-white
          shadow-lg shadow-logoright/30 hover:shadow-xl hover:shadow-logoright/40
          transition-all duration-300"
      >
        {/* soft ping ring to draw attention */}
        <span className="absolute inset-0 rounded-full bg-red-500/40 animate-ping animation-duration-[2.5s] group-hover:hidden" />

        <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold
          transition-all duration-300 group-hover:max-w-40 group-hover:pl-5">
          Ask AI Companion
        </span>
        <span className="relative w-12 h-12 flex items-center justify-center shrink-0">
          <LuBrain size={22} className="transition-transform duration-300 group-hover:rotate-12" />
        </span>
      </Link>
    </div>
  );
};

export default FloatingActions;