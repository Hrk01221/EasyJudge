import { IoBookOutline } from "react-icons/io5";
import { LuArrowRight } from "react-icons/lu";
import {
  TbArrowBadgeUpFilled,
  TbBinaryTree,
  TbSpeakerphone,
} from "react-icons/tb";
import type { IconType } from "react-icons";

interface CommunityCardProps {
  category: string;
  icon: IconType;
  header: string;
  dot: string; // the only colour on the card: a small category dot
  title: string;
  description: string;
  author: string;
  date: string;
  upvotes: string;
}

const posts: CommunityCardProps[] = [
  {
    category: "Editorial",
    icon: IoBookOutline,
    header: "#1",
    dot: "bg-red-500",
    title: "Round #1 editorial: bitmask DP from brute force to AC",
    description: "All six problems, with the key observation behind each.",
    author: "hrk",
    date: "Dec 20, 2026",
    upvotes: "142",
  },
  {
    category: "Tutorial",
    icon: TbBinaryTree,
    header: "Segment trees",
    dot: "bg-emerald-500",
    title: "Lazy propagation without the fear, step by step",
    description: "Range updates and queries in O(log n), with drawings.",
    author: "zubaer",
    date: "Dec 16, 2026",
    upvotes: "2k",
  },
  {
    category: "Announcement",
    icon: TbSpeakerphone,
    header: "Duel Cup is open",
    dot: "bg-amber-500",
    title: "Weekend duel ladder: registration is open",
    description: "Knockout 1v1 rounds, rated, every Saturday.",
    author: "EasyJudge team",
    date: "Dec 9, 2026",
    upvotes: "12k",
  },
];

const CommunityCard = ({
  category,
  icon: Icon,
  header,
  dot,
  title,
  description,
  author,
  date,
  upvotes,
}: CommunityCardProps) => {
  return (
    <div
      className={`group w-full h-full rounded-xl overflow-hidden flex flex-col bg-white ${category == "Announcement" ? "border-t-2 border-orange-400" : category == "Editorial" ? "border-t-2 border-red-400" : "border-t-2 border-green-400"} transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-20px_rgba(16,24,40,0.25)] cursor-pointer`}
    >
      {/* cover */}
      <div className="relative h-36 shrink-0 overflow-hidden bg-gray-50 border-b border-gray-100 px-5 py-4 flex flex-col justify-between">
        <Icon
          size={120}
          className="absolute -right-4 -bottom-6 text-gray-900 opacity-[0.04] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
        />
        <div className="relative flex items-center justify-between">
          <span className="flex items-center gap-2 text-[12px] font-medium text-gray-600">
            <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
            {category}
          </span>
          <Icon className="text-gray-400" size={18} />
        </div>
        <div className="relative text-gray-900 text-3xl font-bold tracking-tight">
          {header}
        </div>
      </div>

      {/* body */}
      <div className="flex-1 px-5 py-4 flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="text-lg font-sans font-semibold text-gray-900 leading-snug">
            {title}
          </div>
          <div className="text-sm font-sans text-gray-500">{description}</div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-[12px] text-gray-500">
          <span>
            <span className="font-medium text-gray-800">{author}</span> · {date}
          </span>
          <span className="flex items-center gap-1 text-gray-600">
            <TbArrowBadgeUpFilled
              size={16}
              className="text-gray-400 group-hover:text-red-500 transition-colors"
            />
            {upvotes}
          </span>
        </div>
      </div>
    </div>
  );
};

const BlogSection = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-10 lg:mt-10 mt-20">
      <div className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-widest text-red-500 animate-fade-in">
          Blog
        </span>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900 animate-fade-in animation-delay-100">
          From the community
        </h2>
        <div className="mt-1 text-sm flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between animate-fade-in animation-delay-200">
          <span className="text-gray-500">
            Editorials, tutorials and announcements.
          </span>
          <button className="self-start sm:self-auto flex items-center gap-2 border border-gray-300 px-3 py-1.5 rounded-md text-sm text-gray-800 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-colors cursor-pointer">
            <span>Read the Blog</span>
            <LuArrowRight />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 animate-fade-in animation-delay-200">
          {posts.length > 0 ? (
            posts.map((p) => <CommunityCard key={p.title} {...p} />)
          ) : (
            <div className="flex justify-center items-center w-[90vw] text-gray-500">No posts available :{"("}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogSection;
