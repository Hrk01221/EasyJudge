import UserInfo from "./profileSectionComponents/UserInfo";
import UserSectionProfile from "./profileSectionComponents/UserSectionProfile";

export interface User {
  username: string;
  rating: number;
  max_rating : number;
  best_rank: number;
  streak : number;
  best_streak: number;
  full_name: string;
  institution: string;
  location: string;
  created_at: string;
  description: string;
  contests: number;
  solved: number;
  submits: number;
  solved_by_difficulty: number[];
}

const user: User = {
  username: "hrk01221",
  rating: 1599,
  max_rating: 1800,
  best_rank: 88,
  streak : 5,
  best_streak : 21,
  full_name: "Hridoy Nandi",
  institution: "AUST",
  location: "Bangladesh",
  created_at: "2026-12-24T10:00:13.703852Z",
  description: "Make the world beautiful and lively :)",
  contests: 14,
  solved: 33,
  submits: 186,
  solved_by_difficulty: [10,12,11],
};
export interface UserInfoProps {
  user: User;
}

const Profile = () => {
  return (
    <div className="container mx-auto px-6 lg:px-10 pt-20">
      <div className="w-full flex flex-col lg:flex-row gap-8">
        <UserInfo/>
        <UserSectionProfile user={user}/>
      </div>
    </div>
  );
};

export default Profile;
