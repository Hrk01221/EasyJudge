import UserInfo from "./profileSectionComponents/UserInfo";
import UserSectionProfile from "./profileSectionComponents/UserSectionProfile";

const Profile = () => {
  return (
    <div className="container mx-auto px-6 lg:px-10 pt-20">
      <div className="w-full flex flex-col lg:flex-row gap-8">
        <UserInfo/>
        <UserSectionProfile/>
      </div>
    </div>
  );
};

export default Profile;
