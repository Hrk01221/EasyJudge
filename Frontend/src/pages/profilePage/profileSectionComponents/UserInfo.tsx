import { AchievementIcon } from "../../../components/AchievementIcon";
import { useAuth } from "../../../context/AuthContext";
import { useAchievement } from "../../../hooks/useAchievement";
import { useProfile } from "../../../hooks/useProfile";
import { useUserStatistics } from "../../../hooks/useUserStatistics";

const UserInfo = () => {
  const { user } = useAuth();
  const { data: profile } = useProfile(user?.id);
  const { data: userStatistics} = useUserStatistics(user?.id);
  const {
    data: achievements = [],
    isLoading,
    isError,
  } = useAchievement(user?.id);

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
  const contests = userStatistics?.contests_participated || 0;
  const solved = userStatistics?.problems_solved || 0;
  const submits = userStatistics?.total_submissions || 0;

  return (
    <div className="lg:w-[20%] space-y-4">
      <div className="flex flex-col gap-6 border border-gray-300 px-4 py-4 rounded-lg">
        <div className="w-full flex gap-4 items-center">
          <span className="w-18 h-18 shrink-0 flex items-center justify-center bg-black font-display text-3xl rounded-xl capitalize text-white">
            {first_letter}
          </span>

          <div className="min-w-0 flex-1 flex flex-col">
            <span className="text-lg px-2 font-bold wrap-break-word">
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

        {isLoading ? (
          <span className="text-sm text-gray-500">Loading...</span>
        ) : isError ? (
          <span className="text-sm text-red-500">
            Couldn't load achievements.
          </span>
        ) : achievements.length === 0 ? (
          <span className="text-sm text-gray-500">
            You have no achievements yet!
          </span>
        ) : (
          <div className="flex text-xs gap-2 flex-wrap">
            {achievements.map((item) => (
              <div key={item.code} className="relative group">
                <div className="bg-gray-100 border border-gray-200 px-2 py-1 rounded-lg flex items-center gap-1 cursor-pointer">
                  <AchievementIcon name={item.icon} />
                  <span>{item.name}</span>
                </div>

                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 rounded-lg bg-gray-900 text-white text-center opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none shadow-lg">
                  <p className="font-semibold text-xs">{item.name}</p>
                  <p className="text-[11px] text-gray-300 mt-1">
                    {item.description}
                  </p>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserInfo;
