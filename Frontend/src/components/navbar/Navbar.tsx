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
  LuSwords,
} from "react-icons/lu";
import { PiRanking, PiTestTubeFill } from "react-icons/pi";
import { CiSearch } from "react-icons/ci";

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

const Navbar = () => {
  const [isloggedin, setIsloggedin] = useState(false);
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
        scrolled ? "border-gray-200 shadow-lg" : "border-transparent"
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
          <div className="border px-3 py-2 font-bold rounded-lg cursor-pointer hover:border-logoright hover:text-logoright transition-all duration-500 ease-in-out">
            <CiSearch size={20}/>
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
        <div
          onClick={() => setMobileSidebar((prev) => !prev)}
          className="lg:hidden border border-gray-500 px-2 py-2 rounded-lg cursor-pointer"
        >
          <RiMenu3Line size={18} className="lg:hidden" />
        </div>

        <div
          ref={navref}
          className={`lg:hidden w-[70%] h-[125vh] absolute right-0 top-0 shadow-2xl bg-white ${mobileSidebar ? "translate-x-0" : "translate-x-full"} transition-all ease-in duration-100`}
        >
          <RiCloseLine
            onClick={() => setMobileSidebar((prev) => !prev)}
            size={24}
            className="absolute top-2 left-2 cursor-pointer"
          />
          {isloggedin && (
            <div className="mt-15 px-2 space-y-6">
              <div className="text-gray-400 text-[12px]">Logged in as</div>
              <div className=" flex justify-center px-6 items-center">
                <Link
                  to={"/profile"}
                  className="cursor-pointer border-2 border-dashed rounded-lg px-10 py-1 hover:scale-105 tracking-widest font-bold font-mono text-lg"
                >
                  Hrk
                </Link>
              </div>
              <div className="px-4 py-2 bg-black rounded-lg cursor-pointer text-white font-bold absolute top-2 right-2">
                Logout
              </div>
            </div>
          )}
          <div
            className={`flex flex-col gap-2 ${isloggedin ? "mt-5" : "mt-15"} px-2`}
          >
            {!isloggedin && (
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
            )}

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
                      <Icon size={18} />
                      {p.name}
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
                      <Icon size={18} />
                      {p.name}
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
                      <Icon size={18} />
                      {p.name}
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