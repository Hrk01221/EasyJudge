import AiCompanionSection from "../components/homeSectionComponents/AiCompanionSection";
import DuelSection from "../components/homeSectionComponents/DuelSection";
import GetStarted from "../components/homeSectionComponents/GetStarted";
import LeaderBoardSection from "../components/homeSectionComponents/LeaderBoardSection";
import UpcomingContestSection from "../components/homeSectionComponents/UpcomingContestSection";
import WelcomeSection from "../components/homeSectionComponents/WelcomeSection";

const Home = () => {
  return (
    <div className="w-full">
      <WelcomeSection />
      <GetStarted />
      <UpcomingContestSection/>
      <AiCompanionSection/>
      <DuelSection/>
      <LeaderBoardSection/>
    </div>
  );
};

export default Home;
