import GetStarted from "../components/homeSectionComponents/GetStarted";
import WelcomeSection from "../components/homeSectionComponents/WelcomeSection";

const Home = () => {
  return (
    <div className="w-full space-y-30">
      <WelcomeSection />
      <GetStarted />
    </div>
  );
};

export default Home;
