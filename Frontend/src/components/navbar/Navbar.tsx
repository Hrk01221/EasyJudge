import { NavLink, Link, useNavigate } from "react-router-dom";
import Logo from "../Logo";
import Explore from "./Explore";
import {
  RiMenu3Line,
  RiCloseLine,
  RiMedalLine,
  RiFileList3Line,
} from "react-icons/ri";
import { IoIosLogIn } from "react-icons/io";
import { IoBookOutline } from "react-icons/io5";
import { RiHome2Line } from "react-icons/ri";
import { useEffect, useState } from "react";
import {
  LuBrain,
  LuFileCode2,
  LuLaptopMinimal,
  LuMessageCircleMore,
  LuSwords,
  LuUser,
  LuHistory,
  LuSettings,
  LuLogOut,
  LuSearch,
} from "react-icons/lu";
import { PiRanking, PiTestTubeFill } from "react-icons/pi";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { TfiHelpAlt } from "react-icons/tfi";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useAuth } from "../../context/AuthContext";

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

const userMenu = [
  { name: "Profile", url: "/profile", icon: LuUser },
  { name: "Submissions", url: "/submissions", icon: LuHistory },
  { name: "Settings", url: "/settings", icon: LuSettings },
];

const Navbar = () => {
  const { user, loading, logout } = useAuth();
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // show bottom border once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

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
                  `rounded-sm px-4 py-2 text-[14px] font-bold border border-transparent transition-colors duration-300 ease-in-out ${
                    isActive
                      ? "bg-logoright/10 text-logoright"
                      : "text-black/70 hover:bg-logoright/10 hover:text-logoright"
                  }`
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
            <LuSearch size={18} />
          </div>
          {!loading && !user && (
            <>
              <Link
                to="/sign-in"
                className="hover:bg-gray-100 px-4 py-2 rounded-lg"
              >
                Login
              </Link>
              <Link
                to="/sign-up"
                className="px-4 py-2 bg-red-500 rounded-sm text-white"
              >
                Sign Up
              </Link>
            </>
          )}

          {user && (
            <div className="relative group">
              {/* a button, so keyboard users can focus it and open the menu */}
              <button
                type="button"
                className="flex gap-1 items-center justify-center cursor-pointer group-hover:bg-logoleft/10 rounded-sm px-6 py-2 text-logoleft text-sm font-bold transition-colors duration-300"
              >
                <span>{user.username}</span>
                <RiArrowDropDownLine
                  size={24}
                  className="transition-transform duration-300 group-hover:rotate-180 text-logoright"
                />
              </button>

              <div className="absolute right-0 top-full pt-4 w-52 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 z-50">
                <div className="bg-white border px-2 border-gray-200 rounded-lg shadow-lg py-2 font-sans tracking-normal text-[14px] font-semibold">
                  {userMenu.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.url}
                        to={item.url}
                        className="flex items-center gap-3 px-4 py-2 text-black/70 rounded-sm hover:bg-logoright/10 hover:text-logoright transition-colors mb-2"
                      >
                        <Icon size={16} />
                        {item.name}
                      </Link>
                    );
                  })}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 text-white bg-red-500 rounded-sm transition-colors cursor-pointer"
                  >
                    <LuLogOut size={16} />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/*for mobile */}
        <div className="flex gap-4 lg:hidden">
          <div className="lg:hidden border px-3 py-2 font-bold rounded-lg cursor-pointer hover:border-logoright hover:text-logoright transition-all duration-500 ease-in-out border-b-2 border-b-logoright">
            <LuSearch size={18} />
          </div>
          <div
            onClick={() => setMobileSidebar((prev) => !prev)}
            className="lg:hidden border border-logoleft px-2 py-2 rounded-lg cursor-pointer text-white bg-logoleft"
          >
            {!mobileSidebar && <RiMenu3Line size={18} className="lg:hidden" />}
            {mobileSidebar && <RiCloseLine size={20} className="lg:hidden" />}
          </div>
        </div>

        <div
          className={`lg:hidden mt-16 w-screen absolute right-0 top-0 bg-white ${mobileSidebar ? "translate-x-0" : "translate-x-full"} transition-all ease-in duration-100 max-h-[calc(100dvh-80px)] overflow-y-auto`}
        >
          <div className={`flex flex-col gap-2 mt-5 px-2`}>
            {!loading && !user && (
              <div className="flex justify-between items-center gap-2">
                <span className="text-[12px] text-gray-500">Get started</span>
                <Link
                  onClick={() => setMobileSidebar(false)}
                  to="/sign-in"
                  className="px-4 py-2 text-sm bg-logoleft text-white rounded-sm"
                >
                  <span className="flex items-center gap-4">
                    <IoIosLogIn size={18} />
                    Sign In
                  </span>
                </Link>
              </div>
            )}

            {user && (
              <div className="flex flex-col gap-2">
                <span className="text-[12px] text-gray-500">Logged in as</span>
                <div className="flex justify-between items-center font-sans text-sm px-2">
                  <div className="flex justify-center items-center gap-3">
                    <span className="rounded-full bg-logoright text-white w-8 h-8 flex justify-center items-center">
                      {user.username.charAt(0).toUpperCase()}
                    </span>
                    <span>{user.username}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileSidebar(false);
                      handleLogout();
                    }}
                    className="cursor-pointer flex gap-2 items-center justify-center bg-red-500 px-4 py-2 text-white rounded-sm"
                  >
                    <LuLogOut size={16} />
                    <span>logout</span>
                  </button>
                </div>

                <div className="w-full h-px bg-linear-to-r from-gray-300 via-gray-200 to-gray-100 m-2"></div>

                <span className="text-[12px] text-logoright">User</span>
                <div className="flex flex-col">
                  {userMenu.map((p) => {
                    const Icon = p.icon;
                    return (
                      <Link
                        onClick={() => setMobileSidebar(false)}
                        key={p.url}
                        to={p.url}
                        className="bg-white p-2 rounded-lg hover:bg-gray-200"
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
            )}

            <div className="w-full h-px bg-linear-to-r from-gray-300 via-gray-200 to-gray-100 m-2"></div>

            <div className="flex flex-col">
              <span className="text-[12px] text-logoright">Pages</span>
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
                      <Icon size={18} className="text-logoleft" />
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
              <span className="text-[12px] text-logoright">Edu</span>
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
                      <Icon size={18} className="text-text-logoleft" />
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
              <span className="text-[12px] text-logoright">Tools</span>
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
                      <Icon size={18} className="text-text-logoleft" />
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
              <span className="text-[12px] text-logoright">Faq</span>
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
                      <Icon size={18} className="text-text-logoleft" />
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
