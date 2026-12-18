import AiCompanionSection from "../components/homeSectionComponents/AiCompanionSection";
import BlogSection from "../components/homeSectionComponents/BlogSection";
import CompilerSection from "../components/homeSectionComponents/CompilerSection";
import DuelSection from "../components/homeSectionComponents/DuelSection";
import FaqSection from "../components/homeSectionComponents/FaqSection";
import GetStarted from "../components/homeSectionComponents/GetStarted";
import IntroVideoSection from "../components/homeSectionComponents/IntroVideoSection";
import LeaderBoardSection from "../components/homeSectionComponents/LeaderBoardSection";
import LearningSection from "../components/homeSectionComponents/LearningSection";
import UpcomingContestSection from "../components/homeSectionComponents/UpcomingContestSection";
import WelcomeSection from "../components/homeSectionComponents/WelcomeSection";

const Home = () => {
  return (
    <div className="w-full">
      <WelcomeSection /> {/* 1. hook: what EasyJudge is */}
      <GetStarted /> {/* 2. first step: pick your level */}
      <UpcomingContestSection />{" "}
      {/* 3. time-sensitive: reason to sign up now */}
      <AiCompanionSection /> {/* 4. unique feature (dark band) */}
      <DuelSection /> {/* 5. unique feature (light) */}
      <CompilerSection /> {/* 6. try the tools (dark band) */}
      <LearningSection /> {/* 7. learning path */}
      <LeaderBoardSection /> {/* 8. social proof */}
      <BlogSection /> {/* 9. community */}
      <FaqSection /> {/* 10. remaining doubts, right before the footer */}
      <IntroVideoSection/>
    </div>
  );
};

export default Home;
