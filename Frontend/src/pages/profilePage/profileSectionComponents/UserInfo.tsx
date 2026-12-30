import { useAuth } from "../../../context/AuthContext";
import { useProfile } from "../../../hooks/useProfile";
import { Flame, Sword, Target, Trophy, type LucideIcon } from "lucide-react";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  unlocked_at: string;
}
const achievements = [
  {
    id: "first-solve",
    name: "First Blood",
    description: "Solved your first problem.",
    icon: Trophy,
    unlocked_at: "2026-12-20T10:00:00Z",
  },
  {
    id: "problem-50",
    name: "Getting Started",
    description: "Solved 50 problems.",
    icon: Target,
    unlocked_at: "2026-12-22T12:00:00Z",
  },
  {
    id: "contest-10",
    name: "Regular Competitor",
    description: "Participated in 10 contests.",
    icon: Sword,
    unlocked_at: "2026-12-24T10:00:00Z",
  },
  {
    id: "streak-7",
    name: "Week Warrior",
    description: "Maintained a 7-day solving streak.",
    icon: Flame,
    unlocked_at: "2026-12-24T15:00:00Z",
  },
];

const UserInfo = () => {
  const { data: profile } = useProfile();
  const { user } = useAuth();

  const first_letter = user?.username[0];
  const joinedDate = user?.created_at;
  const formattedDate = joinedDate
    ? new Date(joinedDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Unknown";
  const username = user?.username || "Anonymous";
  const full_name = profile?.full_name?.trim() || username;
  const description = profile?.description || "Welcome to EasyJudge";
  const institution = profile?.institution || "EJ";
  const location = profile?.location || "Earth";
  const contests = 10;
  const solved = 33;
  const submits = 50;

  return (
    <div className="lg:w-[20%] space-y-4">
      <div className="flex flex-col gap-6 border border-gray-300 px-4 py-4 rounded-lg">
        <div className="w-full flex gap-4 items-center">
          <span className="w-18 h-18 shrink-0 flex items-center justify-center bg-black font-display text-3xl rounded-xl capitalize text-white">
            {first_letter}
          </span>

          <div className="min-w-0 flex-1 flex flex-col">
            <span className="text-2xl px-2 font-bold wrap-break-word">
              {username}
            </span>
            <span className="text-sm px-2 text-gray-500 capitalize whitespace-normal wrap-break-word">
              @{full_name}
            </span>
          </div>
        </div>
        <span className="text-center text-[12px] text-gray-800 italic font-mono border-b rounded-md border-gray-200 bg-gray-100 px-2 py-2 flex justify-center items-center">
          "{description}"
        </span>
        <div className="px-2 text-xs flex flex-col gap-1">
          <div className="text-black flex items-center gap-2">
            <span>{location}</span>·<span>{institution}</span>
          </div>
          <span className="text-gray-500">Joined {formattedDate}</span>
        </div>
        <div className="h-px w-full px-2 bg-gray-200" />
        <div className="flex items-center justify-between text-sm px-4">
          <div className="flex flex-col items-center">
            <span className="font-bold">{contests}</span>
            <span className="text-gray-500">Contests</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-bold">{solved}</span>
            <span className="text-gray-500">Solved</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-bold">{submits}</span>
            <span className="text-gray-500">Submits</span>
          </div>
        </div>
      </div>
      <div className="border border-gray-300 px-4 py-4 rounded-lg flex flex-col gap-2">
        <span className="font-bold">Achievements</span>
        {achievements.length == 0 && (
          <span className="flex items-center text-sm  text-gray-500">
            You Have No Achievements Yet!
          </span>
        )}
        <div className="flex text-xs gap-2 flex-wrap">
          {achievements.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.id} className="relative group">
                <div className="bg-gray-100 border border-gray-200 px-2 py-1 rounded-lg flex items-center gap-1 cursor-pointer">
                  <Icon size={12} />
                  <span>{item.id}</span>
                </div>

                {/* Tooltip */}
                <div
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2
          w-48 p-3 rounded-lg bg-gray-900 text-white text-center
          opacity-0 invisible group-hover:opacity-100 group-hover:visible
          transition-all duration-200 z-50 pointer-events-none shadow-lg"
                >
                  <p className="font-semibold text-xs">{item.name}</p>
                  <p className="text-[11px] text-gray-300 mt-1">
                    {item.description}
                  </p>

                  {/* Tooltip arrow */}
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2
            border-4 border-transparent border-t-gray-900"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default UserInfo;
