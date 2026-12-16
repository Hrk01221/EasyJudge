import AiCompanionSection from "../components/homeSectionComponents/AiCompanionSection";
import GetStarted from "../components/homeSectionComponents/GetStarted";
import WelcomeSection from "../components/homeSectionComponents/WelcomeSection";

const Home = () => {
  return (
    <div className="w-full space-y-10 lg:space-y-30">
      <WelcomeSection />
      <GetStarted />
      <AiCompanionSection/>
    </div>
  );
};

export default Home;
