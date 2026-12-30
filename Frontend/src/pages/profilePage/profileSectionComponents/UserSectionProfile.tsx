import type { UserInfoProps } from "../Profile";
import ContestsSection from "./ContestsSection";
import DuelsSection from "./DuelsSection";
import EditProfile from "./EditProfile";
import OverviewSection from "./overViewSection/OverviewSection";
import SubmissionSection from "./SubmissionSection";
import TopNavbar from "./TopNavbar";
import { useState } from "react";

const sections = [
  OverviewSection,
  SubmissionSection,
  ContestsSection,
  DuelsSection,
  EditProfile
];
const UserSectionProfile = ({ user }: UserInfoProps) => {
  const [active, setActive] = useState(0);
  const ActiveSection = sections[active];
  return (
    <div className="w-full lg:w-[70%] space-y-4">
      <TopNavbar active={active} setActive={setActive} />
      <ActiveSection user={user} />
    </div>
  );
};

export default UserSectionProfile;
