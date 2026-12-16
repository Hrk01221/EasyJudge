import AiCompanionSection from "../components/homeSectionComponents/AiCompanionSection";
import DuelSection from "../components/homeSectionComponents/DuelSection";
import GetStarted from "../components/homeSectionComponents/GetStarted";
import LeaderBoardSection from "../components/homeSectionComponents/LeaderBoardSection";
import WelcomeSection from "../components/homeSectionComponents/WelcomeSection";

const Home = () => {
  return (
    <div className="w-full">
      <WelcomeSection />
      <GetStarted />
      <AiCompanionSection/>
      <DuelSection/>
      <LeaderBoardSection/>
    </div>
  );
};

export default Home;
