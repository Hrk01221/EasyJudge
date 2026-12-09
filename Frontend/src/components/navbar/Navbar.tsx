import { NavLink, Link } from "react-router-dom";
import Logo from "../Logo";
import Explore from "./Explore";
import {
  RiMenu3Line,
  RiCloseLine,
  RiMedalLine,
  RiFileList3Line,
} from "react-icons/ri";
import { IoIosLogIn } from "react-icons/io";
import { IoBookOutline, IoCreateOutline } from "react-icons/io5";
import { RiHome2Line } from "react-icons/ri";
import { useEffect, useRef, useState } from "react";
import {
  LuBrain,
  LuFileCode2,
  LuLaptopMinimal,
  LuMessageCircleMore,
  LuSwords,
} from "react-icons/lu";
import { PiRanking, PiTestTubeFill } from "react-icons/pi";
import { CiSearch } from "react-icons/ci";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { TfiHelpAlt } from "react-icons/tfi";

const navlinks = [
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
];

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
    url: "/learn",
    icon: IoBookOutline,
  },
  {
    name: "Blogs",
    url: "/blogs",
    icon: RiFileList3Line,
  },
  {
    name: "Dual",
    url: "/dual",
    icon: LuSwords,
  },
];

const tools = [
  {
    name: "Compiler",
    url: "/compiler",
    icon: LuLaptopMinimal,
  },
  {
    name: "AI Companion",
    url: "/ai",
    icon: LuBrain,
  },
  {
    name: "Testcase Generator",
    url: "/gen-tc",
    icon: PiTestTubeFill,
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
const Navbar = () => {
  const [isloggedin] = useState(false);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navref = useRef<HTMLDivElement>(null);

  // close mobile sidebar on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navref.current && !navref.current.contains(event.target as Node)) {
        setMobileSidebar(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // show bottom border once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full py-3 z-50 bg-white border-b transition-all duration-300 ${
        mobileSidebar
          ? "border-gray-200 shadow-lg"
          : scrolled
            ? "border-gray-200 shadow-lg"
            : "border-transparent"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-10 flex justify-between">
        {/* Left side with logo */}
        <Logo />
        <div className="hidden relative lg:flex items-center justify-center gap-8 tracking-wide font-sans">
          {navlinks.map((links, idx) => {
            const Icon = links.icon;
            return (
              <NavLink
                to={links.url}
                key={idx}
                className={({ isActive }) =>
                  isActive
                    ? "bg-logoright/10 rounded-sm px-4 py-2 text-logoright font-bold text-[14px]"
                    : "hover:bg-logoright/10 hover:text-logoright rounded-sm px-4 py-2 transition-all duration-300 ease-in-out text-black/70 font-semibold border border-white text-[14px]"
                }
              >
                <div className="flex justify-center items-center gap-2">
                  <Icon />
                  {links.name}
                </div>
              </NavLink>
            );
          })}
          <Explore />
        </div>

        {/* CTA web */}
        <div className="hidden lg:flex items-center justify-center gap-4 font-bold text-[14px] font-mono tracking-widest">
          <div className="border px-3 py-2 font-bold rounded-lg cursor-pointer hover:border-logoright hover:text-logoright transition-all duration-500 ease-in-out border-b-2 border-b-logoright">
            <CiSearch size={20} />
          </div>
          {!isloggedin && (
            <>
              <Link
                to={"/sign-in"}
                className="hover:bg-gray-100 px-4 py-2 rounded-lg"
              >
                Login
              </Link>
              <Link
                to={"/sign-up"}
                className="px-4 py-2 bg-logoright rounded-sm text-white"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/*for mobile */}
        <div className="flex gap-4 lg:hidden">
          <div className="lg:hidden border px-3 py-2 font-bold rounded-lg cursor-pointer hover:border-logoright hover:text-logoright transition-all duration-500 ease-in-out border-b-2 border-b-logoright">
            <CiSearch size={20} />
          </div>
          <div
            onClick={() => setMobileSidebar((prev) => !prev)}
            className="lg:hidden border border-red-400 px-2 py-2 rounded-lg cursor-pointer text-red-500 bg-logoright/10"
          >
            {!mobileSidebar && <RiMenu3Line size={18} className="lg:hidden" />}
            {mobileSidebar && <RiCloseLine size={20} className="lg:hidden" />}
          </div>
        </div>

        <div
          ref={navref}
          className={`lg:hidden mt-16 w-screen absolute right-0 top-0 bg-white ${mobileSidebar ? "translate-x-0" : "translate-x-full"} transition-all ease-in duration-100 max-h-[calc(100dvh-80px)] overflow-y-auto`}
        >
          <div className={`flex flex-col gap-2 mt-5 px-2`}>
            <div className="flex flex-col gap-2">
              <span className="text-[11px] text-gray-400">Get started</span>
              <Link
                onClick={() => setMobileSidebar(false)}
                to={"/sign-in"}
                className="bg-white p-2 rounded-lg hover:bg-gray-200"
              >
                <span className="flex items-center gap-4">
                  <IoIosLogIn size={18} />
                  Sign In
                </span>
              </Link>
              <Link
                onClick={() => setMobileSidebar(false)}
                to={"/sign-up"}
                className="bg-logoright p-2 rounded-lg text-white font-bold"
              >
                <span className="flex items-center gap-4">
                  <IoCreateOutline size={18} />
                  Sign Up
                </span>
              </Link>
            </div>

            <div className="w-full h-px bg-linear-to-r from-gray-300 via-gray-200 to-gray-100 m-2"></div>

            <div className="flex flex-col">
              <span className="text-[11px] text-gray-400">Pages</span>
              {pages.map((p, ind) => {
                const Icon = p.icon;
                return (
                  <Link
                    onClick={() => setMobileSidebar(false)}
                    key={ind}
                    to={p.url}
                    className={`bg-white p-2 rounded-lg hover:bg-gray-200`}
                  >
                    <span className="flex items-center gap-4">
                      <Icon size={18} className="text-gray-500" />
                      <span className="text-[14px] font-sans tracking-wide">
                        {p.name}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="w-full h-px bg-linear-to-r from-gray-300 via-gray-200 to-gray-100 m-2"></div>

            <div className="flex flex-col">
              <span className="text-[11px] text-gray-400">Edu</span>
              {edu.map((p, ind) => {
                const Icon = p.icon;
                return (
                  <Link
                    onClick={() => setMobileSidebar(false)}
                    key={ind}
                    to={p.url}
                    className={`bg-white p-2 rounded-lg hover:bg-gray-200`}
                  >
                    <span className="flex items-center gap-4">
                      <Icon size={18} className="text-gray-500" />
                      <span className="text-[14px] font-sans tracking-wide">
                        {p.name}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="w-full h-px bg-linear-to-r from-gray-300 via-gray-200 to-gray-100 m-2"></div>

            <div className="flex flex-col">
              <span className="text-[11px] text-gray-400">Tools</span>
              {tools.map((p, ind) => {
                const Icon = p.icon;
                return (
                  <Link
                    onClick={() => setMobileSidebar(false)}
                    key={ind}
                    to={p.url}
                    className={`bg-white p-2 rounded-lg hover:bg-gray-200`}
                  >
                    <span className="flex items-center gap-4">
                      <Icon size={18} className="text-gray-500" />
                      <span className="text-[14px] font-sans tracking-wide">
                        {p.name}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="w-full h-px bg-linear-to-r from-gray-300 via-gray-200 to-gray-100 m-2"></div>

            <div className="flex flex-col">
              <span className="text-[11px] text-gray-400">Faq</span>
              {about.map((p, ind) => {
                const Icon = p.icon;
                return (
                  <Link
                    onClick={() => setMobileSidebar(false)}
                    key={ind}
                    to={p.url}
                    className={`bg-white p-2 rounded-lg hover:bg-gray-200`}
                  >
                    <span className="flex items-center gap-4">
                      <Icon size={18} className="text-gray-500" />
                      <span className="text-[14px] font-sans tracking-wide">
                        {p.name}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
