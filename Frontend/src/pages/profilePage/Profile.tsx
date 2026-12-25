import UserRank from "../../constants/UserRank";

export interface User {
  username: string;
  rating: number;
  rank:
    | "Omniscient"
    | "Coder"
    | "Debugger"
    | "Solver"
    | "Strategist"
    | "Architect"
    | "Virtuoso"
    | "Overlord"
    | "Grandmaster"
    | "Singularity";
  full_name: string;
  institution: string;
  location: string;
  created_at: string;
  description: string;
}

const user: User = {
  username: "hrk",
  rating: 1599,
  rank: "Debugger",
  full_name: "Hridoy Nandi",
  institution: "AUST",
  location: "Dhaka",
  created_at: "2026-12-24T10:00:13.703852Z",
  description: "Make the world beautiful and lively :)",
};

const Profile = () => {
  const first_letter = user.username[0];
  const joinedDate = new Date(user.created_at);
  const formattedDate = joinedDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const rank = user.rank;
  return (
    <div className="container mx-auto px-6 lg:px-10 pt-30">
      <div className="border border-gray-300 px-4 py-4 rounded-lg shadow-sm shadow-black/10">
        <div className="flex justify-between">
          <div className="flex items-center gap-6">
            {/* logo */}
            <span className="w-20 h-20 flex items-center justify-center bg-black/90 text-white rounded-full text-3xl font-semibold capitalize font-display">
              {first_letter}
            </span>
            {/* user info */}
            <div className="flex flex-col gap-1">
              <UserRank username={user.username} rank={rank} />
              <div className="flex items-center text-gray-500 text-sm gap-2">
                {user.full_name && <span>{user.full_name}</span>}·
                {user.institution && <span>{user.institution}</span>}·
                {user.location && <span>{user.location}</span>}·
                <span>joined {formattedDate}</span>
              </div>
              {user.description && <span className="text-sm">{user.description}</span>}
            </div>
          </div>
          <div className="flex items-center text-sm text-gray-600 gap-4">
            <button className="border border-gray-300 px-4 py-2 rounded-lg cursor-pointer">
              Edit Profile
            </button>
            <button className="text-white cursor-pointer bg-red-500 px-4 py-2 rounded-lg">Contests</button>
          </div>
        </div>
        <div className="border-t border-gray-300 mt-2">
          
        </div>
      </div>
    </div>
  );
};

export default Profile;
