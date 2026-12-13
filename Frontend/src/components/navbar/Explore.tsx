import {
  LuBrain,
  LuFileCode2,
  LuLaptopMinimal,
  LuMessageCircleMore,
  LuSwords,
} from "react-icons/lu";
import { IoBookOutline } from "react-icons/io5";
import { PiTestTubeFill, PiRanking } from "react-icons/pi";
import {
  RiFileList3Line,
  RiArrowDropDownLine,
  RiArrowDropUpLine,
  RiHome2Line,
  RiMedalLine,
} from "react-icons/ri";
import { NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { TfiHelpAlt } from "react-icons/tfi";
import { IoAddOutline } from "react-icons/io5";
import { LuLayoutGrid } from "react-icons/lu";

const pages = [
  {
    name: "Home",
    url: "/",
    icon: RiHome2Line,
  },
  {
    name: "Problems",
    url: "/problemset",
    icon: LuFileCode2,
  },
  {
    name: "Contests",
    url: "/contest",
    icon: RiMedalLine,
  },
  {
    name: "Leaderboard",
    url: "/rank",
    icon: PiRanking,
  },
];
const edu = [
  {
    name: "Learn",
    description: "Explore programming concepts and tutorials.",
    url: "/learn",
    icon: IoBookOutline,
  },
  {
    name: "Blogs",
    description: "Read articles, tips, and programming insights.",
    url: "/blogs",
    icon: RiFileList3Line,
  },
  {
    name: "Dual",
    description: "Challenge yourself with head-to-head coding battles.",
    url: "/dual",
    icon: LuSwords,
  },
];

const tools = [
  {
    name: "Compiler",
    description: "Write, run, and test your code instantly.",
    url: "/compiler",
    icon: LuLaptopMinimal,
  },
  {
    name: "AI Companion",
    description: "Get AI-powered guidance for problem solving.",
    url: "/ai",
    icon: LuBrain,
  },
  {
    name: "Testcase Generator",
    description: "Generate custom test cases for your problems.",
    url: "/gen-tc",
    icon: PiTestTubeFill,
  },
  {
    name: "Create a Contest",
    description: "Create your own contest.",
    url: "/create-contest",
    icon: IoAddOutline,
  },
];

const about = [
  {
    name: "About EasyJudge",
    description: "Discover EasyJudge and what we offer.",
    url: "/about",
    icon: AiOutlineExclamationCircle,
  },
  {
    name: "Contact Us",
    description: "Get in touch with the EasyJudge team.",
    url: "/contact_us",
    icon: LuMessageCircleMore,
  },
  {
    name: "Help",
    description: "Find answers and get help using EasyJudge.",
    url: "/help",
    icon: TfiHelpAlt,
  },
];

const Explore = () => {
  const [dropDownOpen, setDropDownOpen] = useState(false);
  const [top, setTop] = useState(0);
  const exploreRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  // close on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        exploreRef.current &&
        !exploreRef.current.contains(event.target as Node)
      ) {
        setDropDownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // keep dropdown aligned under the trigger on resize/scroll
  useEffect(() => {
    if (!dropDownOpen) return;
    const updateTop = () => {
      if (triggerRef.current) {
        setTop(triggerRef.current.getBoundingClientRect().bottom + 24);
      }
    };
    updateTop();
    window.addEventListener("resize", updateTop);
    window.addEventListener("scroll", updateTop);
    return () => {
      window.removeEventListener("resize", updateTop);
      window.removeEventListener("scroll", updateTop);
    };
  }, [dropDownOpen]);

  return (
    <div ref={exploreRef} className="relative">
      {/* dropdown trigger */}
      <div
        ref={triggerRef}
        onClick={() => setDropDownOpen((prev) => !prev)}
        className="text-[14px] font-bold rounded-lg p-2 transition-all duration-300 ease-in-out text-black/80 font-sans tracking-wide flex items-center justify-center cursor-pointer"
      >
        <div className="flex gap-2 items-center justify-center">
          <LuLayoutGrid className="text-logoright" size={16}/>
          <span>Explore</span>
        </div>
        {dropDownOpen ? (
          <RiArrowDropUpLine size={24} />
        ) : (
          <RiArrowDropDownLine size={24} />
        )}
      </div>

      {/* Dropdown */}
      <div
        style={{ top }}
        className={`fixed inset-x-[12%] z-50 flex flex-col px-4 py-4 shadow-xl bg-white border border-gray-200 rounded-xl gap-2 ${
          dropDownOpen ? "opacity-100 visible" : "opacity-0 invisible"
        } transition-all ease-linear duration-300`}
      >
        <div className="grid grid-cols-4 gap-4 font-sans">
          <div className="p-4 animate-fade-in animation-delay">
            <h1 className="text-sm text-gray-400 mb-4 ml-2">Pages</h1>
            {pages.map((item, idx) => {
              const Icon = item.icon;
              return (
                <NavLink
                  to={item.url}
                  key={idx}
                  style={{
                    transitionDelay: `${idx * 60}ms`,
                  }}
                  onClick={() => setDropDownOpen(false)}
                  className={({ isActive }) =>
                    `${
                      isActive
                        ? "flex items-center gap-4 w-full rounded-lg px-2 py-2 cursor-pointer hover:bg-gray-100"
                        : "flex items-center gap-4 w-full border border-white rounded-lg px-2 py-2 cursor-pointer hover:bg-gray-100"
                    }
        ${dropDownOpen ? "opacity-100" : "opacity-0"}
        transition-all duration-300
        group
        mb-2
        `
                  }
                >
                  <div className="px-2 py-2 bg-logoright/10 rounded-sm transition-all duration-300 group-hover:bg-logoright">
                    <Icon
                      size={16}
                      className="text-logoright transition-colors duration-300 group-hover:text-white"
                    />
                  </div>

                  <span className="font-sans text-sm transition-colors duration-300 group-hover:text-logoright">
                    {item.name}
                  </span>
                </NavLink>
              );
            })}
          </div>
          <div className="p-4">
            <h1 className="text-sm text-gray-400 mb-4 ml-2">Edu</h1>
            {edu.map((item, idx) => {
              const Icon = item.icon;
              return (
                <NavLink
                  to={item.url}
                  key={idx}
                  style={{
                    transitionDelay: `${idx * 60}ms`,
                  }}
                  onClick={() => setDropDownOpen(false)}
                  className={({ isActive }) =>
                    `${
                      isActive
                        ? "flex items-center gap-4 w-full rounded-lg px-2 py-2 cursor-pointer"
                        : "flex items-center gap-4 w-full border border-white rounded-lg px-2 py-2 cursor-pointer hover:bg-gray-100"
                    }
        ${dropDownOpen ? "opacity-100" : "opacity-0"}
        transition-all duration-300
        group
        mb-2
        `
                  }
                >
                  <div className="px-2 py-2 bg-logoright/10 rounded-sm transition-all duration-300 group-hover:bg-logoright">
                    <Icon
                      size={16}
                      className="text-logoright transition-colors duration-300 group-hover:text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="font-sans text-sm transition-colors duration-300 group-hover:text-logoright">
                      {item.name}
                    </span>
                    <span className="text-[10px] text-gray-500">
                      {item.description}
                    </span>
                  </div>
                </NavLink>
              );
            })}
          </div>
          <div className="p-4">
            <h1 className="text-sm text-gray-400 mb-4 ml-2">Tools</h1>
            {tools.map((item, idx) => {
              const Icon = item.icon;
              return (
                <NavLink
                  to={item.url}
                  key={idx}
                  style={{
                    transitionDelay: `${idx * 60}ms`,
                  }}
                  onClick={() => setDropDownOpen(false)}
                  className={({ isActive }) =>
                    `${
                      isActive
                        ? "flex items-center gap-4 w-full rounded-lg px-2 py-2 cursor-pointer"
                        : "flex items-center gap-4 w-full border border-white rounded-lg px-2 py-2 cursor-pointer hover:bg-gray-100"
                    }
        ${dropDownOpen ? "opacity-100" : "opacity-0"}
        transition-all duration-300
        group
        mb-2
        `
                  }
                >
                  <div className="px-2 py-2 bg-logoright/10 rounded-sm transition-all duration-300 group-hover:bg-logoright">
                    <Icon
                      size={16}
                      className="text-logoright transition-colors duration-300 group-hover:text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="font-sans text-sm transition-colors duration-300 group-hover:text-logoright">
                      {item.name}
                    </span>
                    <span className="text-[10px] text-gray-500">
                      {item.description}
                    </span>
                  </div>
                </NavLink>
              );
            })}
          </div>
          <div className="p-4">
            <h1 className="text-sm text-gray-400 mb-4 ml-2">FAQ</h1>
            {about.map((item, idx) => {
              const Icon = item.icon;
              return (
                <NavLink
                  to={item.url}
                  key={idx}
                  style={{
                    transitionDelay: `${idx * 60}ms`,
                  }}
                  onClick={() => setDropDownOpen(false)}
                  className={({ isActive }) =>
                    `${
                      isActive
                        ? "flex items-center gap-4 w-full rounded-lg px-2 py-2 cursor-pointer"
                        : "flex items-center gap-4 w-full border border-white rounded-lg px-2 py-2 cursor-pointer hover:bg-gray-100"
                    }
        ${dropDownOpen ? "opacity-100" : "opacity-0"}
        transition-all duration-300
        group
        mb-2
        `
                  }
                >
                  <div className="px-2 py-2 bg-logoright/10 rounded-sm transition-all duration-300 group-hover:bg-logoright">
                    <Icon
                      size={16}
                      className="text-logoright transition-colors duration-300 group-hover:text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="font-sans text-sm transition-colors duration-300 group-hover:text-logoright">
                      {item.name}
                    </span>
                    <span className="text-[10px] text-gray-500">
                      {item.description}
                    </span>
                  </div>
                </NavLink>
              );
            })}
          </div>
        </div>
        <div className="w-full h-10 bg-gray-50 rounded-sm px-4 py-2 flex justify-between">
          <span className="text-[12px] text-gray-500">
            Your Journey to Becoming a Better Programmer Starts Here!
          </span>
          <div className="text-[12px] text-red-500 flex gap-2">
            <span className="text-gray-500">new here?</span>
            <span className="cursor-pointer border-b border-gray-50 hover:border-logoright">
              Solve your first problem!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
