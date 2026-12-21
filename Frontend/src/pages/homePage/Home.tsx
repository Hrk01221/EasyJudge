import AiCompanionSection from "./homeSectionComponents/AiCompanionSection";
import BlogSection from "./homeSectionComponents/BlogSection";
import CompilerSection from "./homeSectionComponents/CompilerSection";
import DuelSection from "./homeSectionComponents/DuelSection";
import FaqSection from "./homeSectionComponents/FaqSection";
import GetStarted from "./homeSectionComponents/GetStarted";
import IntroVideoSection from "./homeSectionComponents/IntroVideoSection";
import LeaderBoardSection from "./homeSectionComponents/LeaderBoardSection";
import LearningSection from "./homeSectionComponents/LearningSection";
import UpcomingContestSection from "./homeSectionComponents/UpcomingContestSection";
import WelcomeSection from "./homeSectionComponents/WelcomeSection";

const Home = () => {
  return (
    <div className="w-full">
      <WelcomeSection /> {/* 1. hook: what EasyJudge is */}
      <GetStarted /> {/* 2. first step: pick your level */}
      <UpcomingContestSection /> {/* 3. contest timer */}
      {/* 3. time-sensitive: reason to sign up now */}
      <AiCompanionSection /> {/* 4. unique feature (dark band) */}
      <DuelSection /> {/* 5. unique feature (light) */}
      <CompilerSection /> {/* 6. try the tools (dark band) */}
      <LearningSection /> {/* 7. learning path */}
      <LeaderBoardSection /> {/* 8. social proof */}
      <BlogSection /> {/* 9. community */}
      <FaqSection /> {/* 10. remaining doubts, right before the footer */}
      <IntroVideoSection />
    </div>
  );
};

export default Home;
