import { IoLocationOutline, IoCallOutline } from "react-icons/io5";
import { HiOutlineEnvelope } from "react-icons/hi2";
import Logo from "../components/Logo";
import { RiMedalLine, RiFileList3Line } from "react-icons/ri";
import { IoBookOutline } from "react-icons/io5";
import { RiHome2Line } from "react-icons/ri";
import {
  LuBrain,
  LuFileCode2,
  LuLaptopMinimal,
  LuMessageCircleMore,
  LuSwords,
} from "react-icons/lu";
import { PiRanking, PiTestTubeFill } from "react-icons/pi";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { TfiHelpAlt } from "react-icons/tfi";
import { Link } from "react-router-dom";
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
const sections = [
  { title: "Pages", links: pages },
  { title: "Educational", links: edu },
  { title: "Tools", links: tools },
  { title: "Platform", links: about },
];

const contacts = [
  { icon: IoLocationOutline, text: "Dhaka, Bangladesh" },
  { icon: IoCallOutline, text: "+88012345-67869" },
  { icon: HiOutlineEnvelope, text: "support.easyjudge@gmail.com" },
];

const Footer = () => {
  return (
    <footer className="mt-10 lg:mt-20 bg-[#0A0C10] border-t border-white/6 text-white font-mono">
      <div className="container mx-auto px-6 lg:px-10 pt-10 pb-24 sm:pb-8 space-y-8">
        {/* top: brand + link columns */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">
          {/* brand */}
          <div className="flex flex-col gap-5 lg:w-[24%] lg:shrink-0">
            <Logo variant="dark" />
            <p className="text-gray-400 text-sm max-w-sm">
              A competitive programming platform built by{" "}
              <span className="text-orange-400 font-bold">Hrk</span>. Solve,
              compete and climb.
            </p>
            <div className="space-y-3">
              {contacts.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex gap-2 items-center text-gray-400 font-bold text-sm"
                >
                  <Icon className="shrink-0" />
                  <span className="break-all">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* links: 2 cols on phones, 4 from md up */}
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {sections.map((sec) => (
              <div key={sec.title} className="flex flex-col gap-4 sm:gap-6">
                <div className="text-gray-400 text-sm sm:text-base">
                  {sec.title}
                </div>
                <div className="flex flex-col gap-3 sm:gap-4 text-sm sm:text-base text-white/80">
                  {sec.links.map((p) => (
                    <Link
                      key={p.url}
                      to={p.url}
                      className="w-fit hover:text-white transition-colors duration-200"
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-linear-to-l from-transparent via-white/20 to-white/10 h-px" />

        {/* bottom bar: stacked on phones, row from sm up */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-4 sm:pr-20 text-sm">
          <div className="flex flex-col gap-1 text-gray-400">
            <span>© 2026 EasyJudge · HRK</span>
            <span>All rights reserved.</span>
          </div>
          <div className="flex gap-4 text-gray-400 font-bold">
            <Link to="/terms" className="hover:underline">Terms</Link>|
            <Link to="/privacy" className="hover:underline">Privacy</Link>|
            <Link to="/status" className="hover:underline">Status</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;